import { WritingList, writingMetadata } from "@/views/writing";

export const metadata = writingMetadata("pt");

export default function Page() {
  return <WritingList locale="pt" />;
}
