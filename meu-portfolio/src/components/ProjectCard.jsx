import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function ProjectCard({ title, description }) {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.from(cardRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      ease: "power2.out",
    });
  }, []);

  return (
    <div ref={cardRef} className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
