"use client";

import { useGSAP } from "@gsap/react";
import gsap, { random } from "gsap";
import { useRef } from "react";
import SplitType from "split-type";

const Hero = () => {
  const headRef = useRef(null);
  const boxRef = useRef(null);

  useGSAP(
    () => {
      const splitLines = new SplitType(".split-head", {
        types: "lines",
      });
      const element = gsap.utils.toArray<HTMLElement>(".split-chars");
      const tl = gsap.timeline();
      gsap.fromTo(
        boxRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 2, ease: "power1.inOut" }
      );
      gsap.set(splitLines.lines, {
        opacity: 0,
        y: 50,
      });
      gsap.to(splitLines.lines, {
        opacity: 1,
        duration: 3,
        ease: "power2.inOut",
        stagger: 0.15,
        y: 0,
      });
      element.forEach((el) => {
        const splitChars = new SplitType(el, { types: "chars" });
        gsap.set(splitChars.chars, {
          y: 2,
          opacity: 0,
        });
        gsap.to(splitChars.chars, {
          opacity: 1,
          ease: "none",
          duration: 0.2,
          y: 0,
          stagger: 0.03,
        });
      });
    },
    { scope: headRef }
  );
  return (
    <div className="flex flex-col justify-end items-start w-full h-screen top-0 -z-1">
      <video
        src="/assets/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-1"
      />
      <div className="w-full">
        <h1
          ref={headRef}
          className="split-head text-white text-8xl font-bold w-4/8 p-10"
        >
          Self-driving freight is here.
        </h1>
        <div ref={boxRef} className="w-full h-0.5 bg-[#ffffff1a]"></div>
        <div ref={headRef} className="flex justify-between p-10 text-white">
          <p className="split-chars">100,000+ driverless miles</p>
          <p className="split-chars">3.8 million+ commercial miles</p>
          <p className="split-chars">Nearly 100% on-time delivery</p>
          <p className="split-chars">as of early October 2025</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
