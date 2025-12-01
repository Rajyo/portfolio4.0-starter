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
    title: `Work - ${paramTitle}`,
    description: `This is the page for ${paramTitle}`,
  };
}

export default function SingleWorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
