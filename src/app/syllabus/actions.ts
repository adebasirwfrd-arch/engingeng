"use server";

import { revalidatePath } from "next/cache";
import { markSessionComplete } from "@/lib/syllabus/service";

export async function completeSessionAction(sessionId: string) {
  try {
    await markSessionComplete(sessionId);
    revalidatePath("/syllabus");
    revalidatePath(`/syllabus/${sessionId}`);
    revalidatePath("/dashboard");
    revalidatePath("/path");
    return { ok: true as const };
  } catch (e) {
    return {
      ok: false as const,
      error: e instanceof Error ? e.message : "Could not complete session",
    };
  }
}
