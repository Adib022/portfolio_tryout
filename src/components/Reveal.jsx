import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../lib/utils";

export function Reveal({ delay = 0, y = 18, as = "div", children, ...props }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 40px 0px" }}
      transition={{
        duration: reduceMotion ? 0 : 0.65,
        ease: EASE,
        delay: reduceMotion ? 0 : delay,
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}
