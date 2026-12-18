import type { SlugProps } from "@/views/project";
import { PostPage, postMetadata, postParams } from "@/views/post";

export const dynamicParams = false;
export const generateStaticParams = postParams;
export const generateMetadata = (props: SlugProps) => postMetadata(props, "en");

export default function Page(props: SlugProps) {
  return <PostPage {...props} locale="en" />;
}
