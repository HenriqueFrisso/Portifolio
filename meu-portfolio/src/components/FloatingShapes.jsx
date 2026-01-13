import { useLayoutEffect, useRef, useMemo } from "react";
import { gsap } from "gsap";
import "../styles/components/floating-shapes.css";

export default function FloatingShapes() {
  const floatingRef = useRef([]);

  // Shapes geradas apenas uma vez
  const shapes = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      type: i % 3 === 0 ? "circle" : i % 3 === 1 ? "triangle" : "square",
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: 20 + Math.random() * 50,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
    }));
  }, []);

  useLayoutEffect(() => {
    floatingRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.to(el, {
        y: `+=${20 + Math.random() * 30}`,
        x: `+=${i % 2 === 0 ? 15 : -15}`,
        duration: 3 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        opacity: 0.4 + Math.random() * 0.6,
      });
    });
  }, []);

  const addFloatingRef = (el) => {
    if (el && !floatingRef.current.includes(el)) floatingRef.current.push(el);
  };

  return (
      <div className="floating-shapes">
        {shapes.map((shape, i) => (
          <span
            key={i}
            ref={addFloatingRef}
            className={`shape shape-${shape.type}`}
            style={{
              top: shape.top,
              left: shape.left,
              width: shape.size,
              height: shape.size,
              background: shape.color,
              boxShadow: `0 0 10px ${shape.color}, 0 0 20px ${shape.color}`,
              position: "absolute",
              borderRadius: shape.type === "circle" ? "50%" : "0",
              clipPath:
                shape.type === "triangle"
                  ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                  : "none",
            }}
          />
        ))}
      </div>
  );
}
