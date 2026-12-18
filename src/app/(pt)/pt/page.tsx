import { Home, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("pt");

export default function Page() {
  return <Home locale="pt" />;
}
