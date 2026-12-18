import { WritingList, writingMetadata } from "@/views/writing";

export const metadata = writingMetadata("en");

export default function Page() {
  return <WritingList locale="en" />;
}
