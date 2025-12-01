import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "",
  description: "",
  openGraph: {},
};

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
