import { WritingLab } from "@/components/writing/writing-lab";

export default function WritingPage({
  searchParams,
}: {
  searchParams?: { prompt?: string };
}) {
  return <WritingLab initialPromptId={searchParams?.prompt} />;
}
