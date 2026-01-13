import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "../components/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".projects-animate", {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="projects">
      <h2 className="projects-animate">Projetos</h2>

      <p
        className="projects-animate"
        style={{ maxWidth: "600px", color: "var(--text-soft)" }}
      >
        Alguns projetos que desenvolvi envolvendo jogos, inteligência
        artificial, sistemas embarcados e aplicações web modernas.
      </p>

      <div className="projects-grid">
        <div className="projects-animate">
          <ProjectCard
            title="Guess Who Multiplayer"
            description="Jogo multiplayer com comunicação P2P, sincronização de estado e interface interativa."
          />
        </div>

        <div className="projects-animate">
          <ProjectCard
            title="RoboCup Soccer AI"
            description="IA para simulação de futebol 2D com estratégias dinâmicas e tomada de decisão."
          />
        </div>

        <div className="projects-animate">
          <ProjectCard
            title="Sistema Embarcado com Arduino"
            description="Sistema com sensores, display LCD, EEPROM e múltiplos modos de operação."
          />
        </div>

        <div className="projects-animate">
          <ProjectCard
            title="Portfólio React + GSAP"
            description="Este próprio site, focado em animações, performance e design moderno."
          />
        </div>
      </div>
    </section>
  );
}
