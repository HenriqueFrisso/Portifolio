import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Home() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(containerRef.current.children, {
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="home">
      <div ref={containerRef} className="home-content">
        <h2>
          Olá! <br />
          Eu sou <strong>Henrique Frisso</strong>
        </h2>

        <p>
          Desenvolvedor apaixonado por criar interfaces modernas, animações web
          e experiências interativas. Trabalho com React, GSAP, Java, C++ e
          sistemas embarcados.
        </p>

        <a href="#projects" className="home-cta">
          Ver projetos
        </a>
      </div>
    </section>
  );
}
