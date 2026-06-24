import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Magnetic({ children, range = 0.35, speed = 1 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const xTo = gsap.quickTo(element, "x", { duration: speed, ease: "power3.out" });
    const yTo = gsap.quickTo(element, "y", { duration: speed, ease: "power3.out" });

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = element.getBoundingClientRect();
      
      // Calculate cursor position relative to element center
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      // Apply structural magnetic pull multiplier
      xTo(x * range);
      yTo(y * range);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [range, speed]);

  return React.cloneElement(children, { ref: containerRef });
}