import { SpeakingLab } from "@/components/speaking/speaking-lab";

export default function SpeakingPage({
  searchParams,
}: {
  searchParams?: { prompt?: string };
}) {
  return <SpeakingLab initialPromptId={searchParams?.prompt} />;
}
