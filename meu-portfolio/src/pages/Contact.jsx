import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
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

      tl.from(".contact-animate", {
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
    <section id="contact" ref={sectionRef} className="contact">
      <h2 className="contact-animate">Contato</h2>

      <p
        className="contact-animate"
        style={{
          maxWidth: "500px",
          color: "var(--text-soft)",
          marginBottom: 30,
        }}
      >
        Quer conversar sobre projetos, ideias ou oportunidades? Me envie uma
        mensagem e retorno o mais rápido possível.
      </p>

      <form className="contact-animate">
        <input type="text" placeholder="Seu nome" />
        <input type="email" placeholder="Seu email" />
        <textarea placeholder="Sua mensagem" />
        <button type="submit">Enviar mensagem</button>
      </form>
    </section>
  );
}
