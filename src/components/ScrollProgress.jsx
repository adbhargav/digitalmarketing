import React, { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [p,setP] = useState(0);
  useEffect(()=>{
    const onScroll=()=>{
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const val = (window.scrollY / total) * 100;
      setP(val);
    };
    window.addEventListener("scroll", onScroll, { passive:true });
    return ()=>window.removeEventListener("scroll", onScroll);
  },[]);
  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[70]">
      <div
        className="h-full bg-gradient-to-r from-base-500 to-base-300 transition-[width] duration-150"
        style={{ width: `${p}%` }}
      />
    </div>
  );
}