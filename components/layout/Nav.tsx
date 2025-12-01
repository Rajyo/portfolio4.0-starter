import Link from "next/link";
import React from "react";

type NavType = { name: string; link: string };

export const navData = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "About",
    link: "/about",
  },
  {
    name: "Work",
    link: "/work",
  },
  {
    name: "Blog",
    link: "/blog",
  },
  {
    name: "Contact",
    link: "/contact",
  },
  {
    name: "404",
    link: "/404",
  },
  {
    name: "Services",
    link: "/services",
  },
  {
    name: "Terms",
    link: "/terms-conditions",
  },
  {
    name: "Privacy",
    link: "/privacy-policy",
  },
  {
    name: "Github",
    link: "https://github.com/username",
  },
  {
    name: "Twitter",
    link: "https://x.com/username",
  },
  {
    name: "Linkedin",
    link: "https://www.linkedin.com/username",
  },
  {
    name: "Mail",
    link: "mailto:username@gmail.com",
  },
];

export const NavLink = ({
  nav,
  pathName,
}: {
  nav: NavType;
  pathName: string;
}) => {
  return (
    <Link
      href={nav.link}
      target={nav.link.includes(".com") ? "_blank" : "_self"}
      className={`${
        pathName === nav.link
          ? "cursor-pointer text-(--color-main)"
          : "cursor-pointer text-(--color-custom-foreground-fournary) hover:text-(--color-main)"
      } text-sm tracking-tight sm:text-base`}
    >
      {nav.name}
    </Link>
  );
};
