import { ConversationLab } from "@/components/conversation/conversation-lab";

export const dynamic = "force-dynamic";

export default function ConversationPage({
  searchParams,
}: {
  searchParams?: { id?: string };
}) {
  return <ConversationLab initialId={searchParams?.id} />;
}
