import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Header() {
  const headerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Estado inicial seguro
      gsap.set(headerRef.current, {
        opacity: 0,
        clipPath: "inset(0 0 100% 0)",
      });

      // Animação SEM transform
      gsap.to(headerRef.current, {
        opacity: 1,
        clipPath: "inset(0 0 0% 0)",
        duration: 0.8,
        ease: "power3.out",
        clearProps: "clipPath",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <header ref={headerRef} className="header">
      <h1>Meu Portfólio</h1>
      <nav>
        <a href="#home">Home</a>
        <a href="#projects">Projetos</a>
        <a href="#achievements">Conquistas</a>
        <a href="#contact">Contato</a>
      </nav>
    </header>
  );
}
