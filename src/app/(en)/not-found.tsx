import { NotFound, notFoundMetadata } from "@/views/not-found";

export const metadata = notFoundMetadata("en");

export default function Page() {
  return <NotFound locale="en" />;
}
