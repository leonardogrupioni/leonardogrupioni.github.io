import { Research, researchMetadata } from "@/views/research";

export const metadata = researchMetadata("en");

export default function Page() {
  return <Research locale="en" />;
}
