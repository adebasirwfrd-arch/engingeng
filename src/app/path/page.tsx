import { redirect } from "next/navigation";

/** Legacy 90-day path replaced by S1-style syllabus (blueprint2 Phase A). */
export default function PathRedirectPage() {
  redirect("/syllabus");
}
