"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const About = () => {
  const container = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const split = new SplitType(".split-text", { types: "lines" });
      const images = gsap.utils.toArray<HTMLImageElement>(".scroll-img");
      const totalImages = images.length;

      // initial styles
      gsap.set(split.lines, { color: "gray" });
      gsap.set(images, { opacity: 0, width: "0%" });

      // shared scroll-trigger timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: `+=${totalImages * 1500}`,
          scrub: true,
          pin: true,
        },
      });

      // Text color animation
      tl.to(
        split.lines,
        {
          color: "black",
          stagger: {
            amount: totalImages * 1.5,
          },
          ease: "power2.out",
        },
        0
      );

      // Each image appears line by line (vertically stacked)
      images.forEach((img, i) => {
        const fadeIn = {
          opacity: 1,
          width: "70%",
          ease: "power2.inOut",
          duration: 2,
        };
        const fadeOut = {
          opacity: 0,
          width: "70%",
          ease: "power2.inOut",
          duration: 2,
          display:"none"
        };

        const delay = i * 2.5; // controls spacing between image reveals
        tl.fromTo(img, { opacity: 0, width: "0%" }, fadeIn, delay)
          .to(img, fadeOut, delay + 1.5);
      });
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      className="flex justify-between text-white px-10 py-25 overflow-x-hidden w-full"
    >
      <div className="w-1/2 flex flex-col justify-center items-center gap-10">
        <Image className="scroll-img" src="/assets/Bottom.jpg" alt="" width={600} height={600} />
        <Image className="scroll-img" src="/assets/Cover_Image.jpg" alt="" width={600} height={600} />
        <Image className="scroll-img" src="/assets/download.jpeg" alt="" width={600} height={600} />
      </div>

      <div className="w-1/2 flex justify-center">
        <h1 className="split-text text-4xl font-bold leading-relaxed max-w-3xl text-gray-500">
          The Aurora Driver is designed to improve road safety and supply chain
          efficiency through self-driving freight technology. <br />
          <br />
          Built with cutting-edge hardware and powerful software backed by
          Verifiable AI, the Aurora Driver brings the benefits of autonomy into
          your fleet.
          <br />
          <br />
          And it’s here today. Now hauling customer loads in Texas.
        </h1>
      </div>
    </div>
  );
};

export default About;
