import { Talks, talksMetadata } from "@/views/talks";

export const metadata = talksMetadata("pt");

export default function Page() {
  return <Talks locale="pt" />;
}
