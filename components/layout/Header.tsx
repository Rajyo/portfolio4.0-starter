"use client";

import React, { useEffect, useState } from "react";
import { navData, NavLink } from "./Nav";
import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
const ToggleTheme = dynamic(() => import("../ToggleTheme"), { ssr: false });

const Header = () => {
  const pathName = usePathname();
  const [scrollY, setScrollY] = useState(0);
  const [isFixed, setIsFixed] = useState(true);

  const handleScroll = () => {
    // Add Data
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollY]);

  return (
    <header
      className={`z-50 flex w-full max-w-4xl justify-between bg-(--color-custom-background) px-5 py-4 transition-all duration-300 lg:px-8 ${
        isFixed ? "fixed" : "absolute"
      }`}
    >
      <nav className="flex items-center gap-3 tracking-tight sm:gap-5">
        <Link
          href={"/"}
          className={`cursor-pointer text-[20px] font-extrabold tracking-normal font-stretch-extra-expanded sm:text-[22px] ${
            pathName === "/"
              ? "text-(--color-main)"
              : "text-(--color-custom-foreground-color) hover:text-(--color-main)"
          }`}
        >
          PK
        </Link>
        <h1 className="h-4.5 border-l-2 border-(--color-ring) opacity-50"></h1>
        {navData.slice(1, 5).map((nav, idx) => (
          <NavLink nav={nav} pathName={pathName} key={idx} />
        ))}
      </nav>
      <div className="z-50 flex items-center gap-x-5">
        <ToggleTheme />
      </div>
    </header>
  );
};

export default Header;
