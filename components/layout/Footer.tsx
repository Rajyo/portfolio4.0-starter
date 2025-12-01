"use client";

import { Github, Linkedin, MailOpen, Twitter } from "lucide-react";
import React from "react";
import { navData, NavLink } from "./Nav";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ScreenFitText } from "../ScreenFitText";
import { Button } from "../ui/button";

const Footer = () => {
  const pathName = usePathname();
  return (
    <footer className="relative flex w-full flex-col overflow-hidden border-t-[1px] border-(--color-custom-foreground-sevenary) px-5 pt-12 lg:px-8">
      <div className="flex flex-col justify-between gap-16 sm:flex-row sm:gap-5">
        <div className="flex flex-col justify-between gap-5 sm:w-72 sm:gap-0">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Image
                src="/image.png"
                alt="Profile Pic"
                width={100}
                height={100}
                className="h-12 w-12 rounded-sm object-center object-cover"
              />
              <div className="tracking-tight">
                <h1 className="text-xl font-semibold">Name</h1>
                <p className="text-sm font-light text-(--color-custom-foreground-fournary)">
                  Profession / Role
                </p>
              </div>
            </div>
            <p className="leading-tight tracking-tight text-(--color-custom-foreground-fivenary)"></p>
          </div>

          <Link href="/contact">
            <Button
              variant="secondary"
              className="w-full cursor-pointer border-[1px] border-black/10 bg-(--color-custom-foreground-eightnary) text-sm text-(--color-custom-foreground-fournary) hover:bg-(--color-custom-foreground-sixnary) hover:text-(--color-custom-foreground-color) sm:text-base"
            >
              Contact Me
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:flex sm:gap-12 md:gap-16">
          <div className="flex flex-col gap-5 sm:gap-6">
            <h1 className="font-medium text-(--color-custom-foreground-secondary) sm:text-lg">
              Pages
            </h1>
            <div className="flex flex-col gap-2">
              {navData.slice(0, 4).map((nav, idx) => (
                <NavLink nav={nav} pathName={pathName} key={idx} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-5 sm:gap-6">
            <h1 className="font-medium text-(--color-custom-foreground-secondary) sm:text-lg">
              Utilities
            </h1>
            <div className="flex flex-col gap-2">
              {navData.slice(5, 9).map((nav, idx) => (
                <NavLink nav={nav} pathName={pathName} key={idx} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-5 sm:gap-6">
            <h1 className="font-medium text-(--color-custom-foreground-secondary) sm:text-lg">
              Socials
            </h1>
            <div className="flex flex-col gap-2">
              {navData.slice(9, 14).map((nav, idx) => (
                <NavLink nav={nav} pathName={pathName} key={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* <ScreenFitText /> */}
    </footer>
  );
};

export default Footer;
