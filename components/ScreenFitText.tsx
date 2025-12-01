import React, { useEffect, useRef } from "react";

export const ScreenFitText = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    resizeText();

    window.addEventListener("resize", resizeText);

    return () => {
      window.removeEventListener("resize", resizeText);
    };
  }, []);

  const resizeText = () => {
    // Add Data
  };

  return (
    <div
      className="mt-10 flex w-full items-center overflow-hidden"
      ref={containerRef}
    >
      <span
        className="mx-auto text-center font-extrabold whitespace-nowrap text-(--color-custom-foreground-eightnary) uppercase"
        ref={textRef}
      >
        Prajyot
      </span>
    </div>
  );
};
