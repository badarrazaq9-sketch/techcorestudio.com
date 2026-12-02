// src/app/Webside-Questionnaier/page.tsx
// Legacy misspelled route kept only as a redirect: the questionnaire now
// lives at /questionnaire. This stub exists so old links/bookmarks keep
// working; do not add content here.
import { redirect } from "next/navigation";

export default function LegacyQuestionnaireRedirect() {
  redirect("/questionnaire");
}
