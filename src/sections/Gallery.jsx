import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ImageContainer from "@/components/ImageContainer";

const imageSrc = [
  {
    src: "https://picsum.photos/id/1/640/480",
    alt: "Image 1",
  },
  {
    src: "https://picsum.photos/id/2/640/480",
    alt: "Image 2",
  },
  {
    src: "https://picsum.photos/id/3/640/480",
    alt: "Image 3",
  },
  {
    src: "https://picsum.photos/id/4/640/480",
    alt: "Image 4",
  },
  {
    src: "https://picsum.photos/id/5/640/480",
    alt: "Image 5",
  },
];

function Gallery() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

  return (
    <div
      ref={targetRef}
      className="bg-gray-600 w-full h-[400vh] text-4xl text-white"
    >
      <div className="h-[100vh] sticky top-0 flex justify-start items-center overflow-hidden">
        <motion.div className="flex gap-4 px-4" style={{ x }}>
          {imageSrc.map((image, index) => (
            <ImageContainer key={index} image={image} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Gallery;
