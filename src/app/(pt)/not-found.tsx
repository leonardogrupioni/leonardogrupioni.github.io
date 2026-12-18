import { NotFound, notFoundMetadata } from "@/views/not-found";

export const metadata = notFoundMetadata("pt");

export default function Page() {
  return <NotFound locale="pt" />;
}
