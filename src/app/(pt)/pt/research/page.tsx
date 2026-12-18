import { Research, researchMetadata } from "@/views/research";

export const metadata = researchMetadata("pt");

export default function Page() {
  return <Research locale="pt" />;
}
