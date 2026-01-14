import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import SoccerSimAchievement from "../components/achievements/soccer-sim/SoccerSimAchievement";

export default function Achievements() {
  const containerRef = useRef(null);
  const timelineRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const achievements = [
    {
      title: "Soccer Simulation 2D",
      description: "",
      color: "#4caf50",
    },
    {
      title: "Olimpíada Brasileira de Matemática",
      description: "Curso completo de React com Hooks e Context API",
      color: "#7c7cff",
    },
  ];

  const visibleRange = 2;
  const spacing = 180;

  const wrapIndex = (index) => {
    if (index < 0) return achievements.length - 1;
    if (index >= achievements.length) return 0;
    return index;
  };

  const handleSelect = (index) => {
    if (index === current) return;

    const right = wrapIndex(current + 1);
    const left = wrapIndex(current - 1);

    if (index !== right && index !== left) return;

    const direction = index === right ? 1 : -1;
    setCurrent(wrapIndex(current + direction));
  };

  useLayoutEffect(() => {
    const cards = Array.from(containerRef.current.children);

    timelineRef.current?.kill();
    timelineRef.current = gsap.timeline({
      defaults: { duration: 0.5, ease: "power3.out" },
    });

    cards.forEach((card, i) => {
      let offset = i - current;

      if (offset > achievements.length / 2) offset -= achievements.length;
      if (offset < -achievements.length / 2) offset += achievements.length;

      const isVisible = Math.abs(offset) <= visibleRange;
      const isAdjacent = Math.abs(offset) === 1;

      const x = offset * spacing * 0.6;
      const scale = offset === 0 ? 1.15 : 0.9;
      const opacity = isVisible ? 1 : 0;
      const zIndex = achievements.length - Math.abs(offset);
      const blur = offset === 0 ? "blur(0px)" : "blur(1px)";

      timelineRef.current.to(
        card,
        {
          x,
          scale,
          opacity,
          zIndex,
          filter: blur,
          pointerEvents: isAdjacent || offset === 0 ? "auto" : "none",
        },
        0
      );
    });

    return () => timelineRef.current?.kill();
  }, [current, achievements.length]);

  return (
    <section id="achievements" className="achievements">
      <h2>Minhas Conquistas</h2>

      <div className="carousel-wrapper">
        <div ref={containerRef} className="carousel-3d">
          {achievements.map((item, index) => (
            <div
              key={index}
              className={`achievement-card ${
                index === current ? "active" : ""
              }`}
              onClick={() => handleSelect(index)}
              style={{ "--card-color": item.color }}
            >
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>

      <div
        className="achievement-description"
        style={{ "--card-color": achievements[current].color }}
      >
        <p>{achievements[current].description}</p>

        {achievements[current].title === "Soccer Simulation 2D" && (
          <SoccerSimAchievement />
        )}
      </div>
    </section>
  );
}
