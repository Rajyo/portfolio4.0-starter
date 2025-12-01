import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { title: string };
}): Promise<Metadata> {
  const param = await params;
  const paramTitle =
    typeof param.title === "string" ? decodeURIComponent(param.title) : "";
  return {
    title: `Blog - ${paramTitle}`,
    description: `This is the page for ${paramTitle}`,
  };
}

export default function SingleBlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
