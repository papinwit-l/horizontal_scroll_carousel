import React from "react";
import { motion } from "framer-motion";

function ImageContainer({ image }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0, threshold: 0.99 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="rounded-xl max-w-[none]"
      />
    </motion.div>
  );
}

export default ImageContainer;
