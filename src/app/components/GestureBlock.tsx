'use client'
import { AnimatePresence } from "motion/react"
import * as motion from "motion/react-client"
import { useEffect, useState } from "react";

type GestureBlockProps = {
  children?: React.ReactNode;
  color?: string;
};

export default function GestureBlock({children, color = 'bg-purple-500'}: GestureBlockProps)  {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
    let remaining = 500; // 2 seconds total
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (remaining <= 0) {
        setIsVisible(true);
        return;
      }

      const delay = Math.floor(Math.random() * (1000 - 100 + 1)) + 100;
      timeoutId = setTimeout(() => {
        remaining -= delay;
        tick();
      }, delay);
    };

    tick();

    return () => clearTimeout(timeoutId); // cleanup on unmount
  }, []);


    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
                opacity: isVisible ? 1 : 0,
                scale: isVisible ? 1 : 0.8,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            whileHover={isVisible ? { scale: 1.05 } : {}}
            whileTap={isVisible ? { scale: 0.95 } : {}}
            className={`${color} rounded-lg min-h-[100px] h-full w-full`}
            >
            {children}
        </motion.div>
    )
}

/**
 * ==============   Styles   ================
 */

const box = {
    // display: 'flex',
    // alignItems: 'center',
    // justifyContent: 'center',
    // backgroundColor: "#9911ff",
    borderRadius: 5,
}
