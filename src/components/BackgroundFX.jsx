import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function BackgroundFX() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 30, damping: 20 });
  const sy = useSpring(my, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const move = e => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 40);
      my.set((e.clientY / window.innerHeight - 0.5) * 40);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx,my]);

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="fixed inset-0 -z-10 pointer-events-none"
    >
      <div className="absolute inset-0 opacity-20 mix-blend-normal">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,#343434,transparent_60%),radial-gradient(circle_at_80%_70%,#3d3d3d,transparent_60%)] blur-[120px]" />
      </div>
      <div className="absolute inset-0 opacity-10 mix-blend-plus-lighter">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,#4a4a4a,transparent_55%),radial-gradient(circle_at_15%_85%,#2d2d2d,transparent_65%)] blur-[140px]" />
      </div>
    </motion.div>
  );
}