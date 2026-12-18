import type { SlugProps } from "@/views/project";
import { PublicationPage, publicationMetadata, publicationParams } from "@/views/publication";

export const dynamicParams = false;
export const generateStaticParams = publicationParams;
export const generateMetadata = (props: SlugProps) => publicationMetadata(props, "pt");

export default function Page(props: SlugProps) {
  return <PublicationPage {...props} locale="pt" />;
}
