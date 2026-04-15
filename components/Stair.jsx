import { animate, AnimatePresence, motion } from "framer-motion";
const stairAnimation = {
  initial: {
    y: "0%",
  },
  animate: {
    y: "100%",
  },
  exit: {
    y: ["100%", "0%"],
  },
};
const reverseIndex = (index) => {
  const total = 6;
  return total - index - 1;
};
const Stair = () => {
  return (
    <>
      {[...Array(6)].map((_, index) => {
        return (
          <motion.div
            key={index}
            variants={stairAnimation}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{
              duration: 0.4,
              ease: "easeInOut",
              delay: reverseIndex(index) * 0.1,
            }}
            className="h-full w-1/6 bg-white"
          />
        );
      })}
    </>
  );
};

export default Stair;
