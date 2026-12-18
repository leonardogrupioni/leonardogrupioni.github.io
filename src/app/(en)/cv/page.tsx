import { CV, cvMetadata } from "@/views/cv";

export const metadata = cvMetadata("en");

export default function Page() {
  return <CV locale="en" />;
}
