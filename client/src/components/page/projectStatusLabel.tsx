import { type Project } from "@/lib/cms-client";

/** Visitor-facing status wording. "Construction" is shown as "In Progress" and an unset status as "Details to confirm", matching the 2026 catalogue. */
export function projectStatusLabel(status: Project["status"]) {
  if (status === "Construction") return "In Progress";
  if (status === "To confirm") return "Details to confirm";
  return status;
}
