import { Talks, talksMetadata } from "@/views/talks";

export const metadata = talksMetadata("en");

export default function Page() {
  return <Talks locale="en" />;
}
