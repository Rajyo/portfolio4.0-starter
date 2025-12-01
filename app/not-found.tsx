import Link from "next/link";
import React from "react";

export const metadata = {
  title: "404 - Page Not Found",
  description: "Sorry, the page you are looking for does not exist.",
};

const NotFound = () => {
  return <section className="sm:min-h-[40vh] min-h-[25vh]">Page Not Found</section>;
};

export default NotFound;
