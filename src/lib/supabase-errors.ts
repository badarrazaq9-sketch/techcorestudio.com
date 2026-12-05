// src/lib/supabase-errors.ts
// Helpers that tell a Supabase (PostgREST) failure apart by cause, so the
// admin UI can say exactly what is wrong instead of blaming every
// database failure on the same table.
//
// Supabase-js returns failures as { code, message, ... } objects rather
// than throwing, so callers pass the error object straight in:
//   missingTableFromError(leadError) -> "website_questionnaires" | null
//   permissionDeniedFromError(ndaError) -> true | false
//
// Detected causes:
//   * Missing table — PostgREST code PGRST205 ("Could not find the table
//     'public.<table>' in the schema cache") or Postgres 42P01
//     (relation "public.<table>" does not exist).
//   * Permission denied — Postgres 42501, the DezignLoop failure: the
//     table exists but the role was never GRANTed access to it.

type SupabaseErrorLike = {
  code?: string;
  message?: string;
} | null | undefined;

type SupabaseErrorObject = {
  code?: string;
  message?: string;
};

function tableFromMessage(message: string): string | null {
  const schemaCache = /table 'public\.([A-Za-z0-9_]+)'/.exec(message);
  if (schemaCache) return schemaCache[1];

  const relation = /relation "(?:public\.)?([A-Za-z0-9_]+)" does not exist/.exec(
    message
  );
  if (relation) return relation[1];

  return null;
}

export function missingTableFromError(
  error: SupabaseErrorLike | unknown
): string | null {
  if (!error || typeof error !== "object") return null;

  const { code, message } = error as SupabaseErrorObject;

  if (code !== "PGRST205" && code !== "42P01") return null;

  return typeof message === "string" ? tableFromMessage(message) : null;
}

export function permissionDeniedFromError(
  error: SupabaseErrorLike | unknown
): boolean {
  if (!error || typeof error !== "object") return false;

  return (error as SupabaseErrorObject).code === "42501";
}

/** True when the error is either a missing table or a permission failure. */
export function isTableSetupError(error: unknown): boolean {
  return (
    missingTableFromError(error) !== null ||
    permissionDeniedFromError(error)
  );
}
