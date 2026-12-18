import type { SlugProps } from "@/views/project";
import { ProjectPage, projectMetadata, projectParams } from "@/views/project";

export const dynamicParams = false;
export const generateStaticParams = projectParams;
export const generateMetadata = (props: SlugProps) => projectMetadata(props, "en");

export default function Page(props: SlugProps) {
  return <ProjectPage {...props} locale="en" />;
}
