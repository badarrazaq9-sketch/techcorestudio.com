// src/lib/admin-login-rate-limit.ts
// Dictionary / brute-force protection for the single-admin login.
//
// Rules (per IP address AND per email, independently):
//   * 5 failed attempts within a 15-minute window locks that key out
//     for 15 minutes. A successful login clears both keys.
//   * The login route returns the same generic "Invalid email or
//     password" for wrong credentials either way (no user enumeration);
//     only a locked-out key gets a 429 with a "try again later" message.
//
// Store: a small Supabase table (admin_login_attempts, see
// supabase/migrations/002_add_admin_login_attempts_and_logs.sql) so the
// counters survive across Vercel serverless invocations. When the table
// is missing or the database is unreachable, an in-memory Map is the
// fallback — best effort within one warm instance — and the limiter NEVER
// throws: a store failure means the attempt is allowed through (the login
// itself still fails closed on wrong credentials). No passwords, tokens
// or emails are ever logged — only lockout events, without values.

import { getServiceClient } from "@/lib/supabase-admin";

export const LOGIN_MAX_FAILED_ATTEMPTS = 5;
export const LOGIN_ATTEMPT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const LOGIN_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

const ATTEMPTS_TABLE = "admin_login_attempts";

// A hung or unreachable database must never hang login: every store
// call races a short timeout, and a timeout is treated exactly like
// any other store failure (memory fallback).
const STORE_TIMEOUT_MS = 2000;

async function withTimeout<T>(
  promise: PromiseLike<T>,
  ms: number
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("store timeout")), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

type AttemptState = {
  attempts: number;
  firstAttemptAt: number;
  lockedUntil: number | null;
};

const memoryStore = new Map<string, AttemptState>();

function toState(row: {
  attempts?: unknown;
  first_attempt_at?: unknown;
  locked_until?: unknown;
}): AttemptState {
  return {
    attempts: typeof row.attempts === "number" ? row.attempts : 0,
    firstAttemptAt:
      typeof row.first_attempt_at === "string"
        ? Date.parse(row.first_attempt_at) || 0
        : 0,
    lockedUntil:
      typeof row.locked_until === "string"
        ? Date.parse(row.locked_until) || null
        : null,
  };
}

async function readState(key: string): Promise<AttemptState | null> {
  const supabase = getServiceClient();
  if (supabase) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from(ATTEMPTS_TABLE)
          .select("attempts, first_attempt_at, locked_until")
          .eq("key", key)
          .maybeSingle(),
        STORE_TIMEOUT_MS
      );

      if (!error && data) return toState(data);
      // Error (e.g. table not created yet) — fall through to memory.
    } catch {
      // Database unreachable or too slow — fall through to memory.
    }
  }
  return memoryStore.get(key) ?? null;
}

async function writeState(key: string, state: AttemptState): Promise<void> {
  memoryStore.set(key, state);
  const supabase = getServiceClient();
  if (!supabase) return;
  try {
    const { error } = await withTimeout(
      supabase.from(ATTEMPTS_TABLE).upsert(
        {
          key,
          attempts: state.attempts,
          first_attempt_at: new Date(state.firstAttemptAt).toISOString(),
          last_attempt_at: new Date().toISOString(),
          locked_until: state.lockedUntil
            ? new Date(state.lockedUntil).toISOString()
            : null,
        },
        { onConflict: "key" }
      ),
      STORE_TIMEOUT_MS
    );
    if (error) {
      console.error("Login rate-limit store write failed:", error.message);
    }
  } catch (err) {
    console.error("Login rate-limit store write failed:", err);
  }
}

async function deleteState(key: string): Promise<void> {
  memoryStore.delete(key);
  const supabase = getServiceClient();
  if (!supabase) return;
  try {
    await withTimeout(
      supabase.from(ATTEMPTS_TABLE).delete().eq("key", key),
      STORE_TIMEOUT_MS
    );
  } catch {
    // Best effort — a stale row simply expires by its own window.
  }
}

function keysFor(ip: string, email: string): string[] {
  return [`ip:${ip}`, `email:${email.trim().toLowerCase()}`];
}

/**
 * True when either the IP or the email is currently locked out.
 * Never throws — on any store failure the attempt is allowed through.
 */
export async function isLoginBlocked(
  ip: string,
  email: string
): Promise<{ blocked: boolean; retryAfterSeconds: number }> {
  const now = Date.now();
  try {
    // Both keys are independent — check them in parallel.
    const states = await Promise.all(
      keysFor(ip, email).map((key) => readState(key))
    );
    for (const state of states) {
      if (!state) continue;
      if (state.lockedUntil && state.lockedUntil > now) {
        return {
          blocked: true,
          retryAfterSeconds: Math.ceil((state.lockedUntil - now) / 1000),
        };
      }
    }
  } catch {
    // Store failure: allow the attempt (auth itself still fails closed).
  }
  return { blocked: false, retryAfterSeconds: 0 };
}

/**
 * Record one failed login attempt for both the IP and the email.
 * Locks a key out once it reaches the limit inside the window.
 * Never throws.
 */
export async function recordLoginFailure(
  ip: string,
  email: string
): Promise<void> {
  const now = Date.now();
  // Both keys are independent — record them in parallel.
  await Promise.all(
    keysFor(ip, email).map(async (key) => {
      try {
        const prev = await readState(key);
        let attempts = 1;
        let firstAttemptAt = now;
        if (prev && now - prev.firstAttemptAt < LOGIN_ATTEMPT_WINDOW_MS) {
          attempts = prev.attempts + 1;
          firstAttemptAt = prev.firstAttemptAt;
        }
        let lockedUntil: number | null =
          prev?.lockedUntil && prev.lockedUntil > now ? prev.lockedUntil : null;
        if (attempts >= LOGIN_MAX_FAILED_ATTEMPTS) {
          lockedUntil = now + LOGIN_LOCKOUT_MS;
        }
        await writeState(key, { attempts, firstAttemptAt, lockedUntil });
        if (lockedUntil) {
          console.warn("Admin login locked out after repeated failures");
        }
      } catch {
        // Never let the limiter break the login flow.
      }
    })
  );
}

/** Clear the counters for an IP + email after a successful login. */
export async function clearLoginAttempts(
  ip: string,
  email: string
): Promise<void> {
  await Promise.all(
    keysFor(ip, email).map(async (key) => {
      try {
        await deleteState(key);
      } catch {
        // Best effort.
      }
    })
  );
}
