import { notFound } from "next/navigation";
import { SessionClassroom } from "@/components/syllabus/session-classroom";
import { getSessionDetail } from "@/lib/syllabus/service";

export const dynamic = "force-dynamic";

export default async function SessionDetailPage({
  params,
}: {
  params: { sessionId: string };
}) {
  const session = await getSessionDetail(params.sessionId);
  if (!session) notFound();

  if (!session.unlocked) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="gojek-card px-5 py-6 text-sm text-muted-foreground">
          This lecture is locked. Complete the previous session first.
        </div>
      </div>
    );
  }

  return (
    <SessionClassroom
      sessionId={session.id}
      courseCode={session.courseCode}
      courseName={session.courseName}
      topic={session.topic}
      meta={`S${session.semester} · W${String(session.week).padStart(2, "0")} · ${session.day} · ${session.sessionKind}`}
      objectives={session.objectives}
      lesson={session.lesson}
      requiredTasks={session.requiredTasks}
      completed={session.completed}
      prevId={session.prevId}
      nextId={session.nextId}
    />
  );
}
