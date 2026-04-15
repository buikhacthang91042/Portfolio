"use client";
import { motion, AnimatePresence, easeInOut } from "framer-motion";

import { usePathname } from "next/navigation";
import Stair from "./Stair";
const StairTransition = () => {
  const pathName = usePathname();
  return (
    <>
      <AnimatePresence mode="wait">
        <div key={pathName}>
          <div className="h-screen w-screen fixed top-0 left-0 right-0 pointer-events-none z-40 flex">
            <Stair />
          </div>
          <motion.div
            className="h-screen w-screen bg-primary fixed top-0 pointer-events-none"
            initial={{ opacity: 1 }}
            animate={{
              opacity: 0,
              transition: { delay: 1, duration: 0.5, ease: "easeInOut" },
            }}
          />
        </div>
      </AnimatePresence>
    </>
  );
};

export default StairTransition;
