import { CV, cvMetadata } from "@/views/cv";

export const metadata = cvMetadata("pt");

export default function Page() {
  return <CV locale="pt" />;
}
