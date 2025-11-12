import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";

const Loader = () => {
  const imageRef = useRef(null);
  useGSAP(() => {
    gsap.fromTo(
      imageRef.current,
      { scale: 0 },
      {
        strokeDashoffset: 0,
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power2.Out",
      }
    );
  }, []);
  return (
    <div
      ref={imageRef}
      className="path flex w-full justify-center items-center h-screen opacity-0"
    >
      <Image src="/assets/loader.png" width={500} height={500} alt="" />
    </div>
  );
};

export default Loader;
