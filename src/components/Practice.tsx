"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const Practice = () => {
  const container = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      var tl = gsap.timeline();
    },
    { scope: container }
  );
  return (
    <div>
      <div id="page1" className="w-full h-screen bg-blue-300 flex justify-center items-center">
        <div id="box" className="w-75 h-75 bg-red-500"></div>
      </div>
      <div id="page2" className="w-full h-screen bg-blue-400 flex justify-center items-center">
        <div id="box" className="w-75 h-75 bg-red-500"></div>
      </div>
      <div id="page3" className="w-full h-screen bg-blue-500 flex justify-center items-center">
        <div id="box" className="w-75 h-75 bg-red-500"></div>
      </div>
    </div>
  );
};

export default Practice;
