import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import avatarHome from "../assets/avatar-home.jpg";
import avatarAbout from "../assets/avatar-about.jpg";
import avatarProjects from "../assets/avatar-projects.jpg";
import avatarContact from "../assets/avatar-contact.jpg";
import avatarAchievements from "../assets/avatar-achievements.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const avatarRef = useRef(null);
  const avatarImgRef = useRef(null);
  const contentRef = useRef(null);
  const hoverTl = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      /* ================= ESTADO INICIAL ================= */
      gsap.set(containerRef.current, {
        width: 160,
        height: 160,
        borderRadius: "50%",
        y: 50, // posição inicial um pouco mais embaixo
      });

      gsap.set(contentRef.current, {
        opacity: 0,
        pointerEvents: "none",
      });

      /* ================= PARALLAX ================= */
      // gsap.to(containerRef.current, {
      //   y: 450,
      //   ease: "none",
      //   scrollTrigger: {
      //     trigger: "#scroll-root",
      //     start: "top top",
      //     end: "bottom bottom",
      //     scrub: true,
      //   },
      // });

      /* ================= HOVER ================= */
      hoverTl.current = gsap.timeline({ paused: true });

      hoverTl.current
        .to(containerRef.current, {
          width: 700,
          height: 420,
          borderRadius: 24,
          duration: 0.6,
          ease: "power3.inOut",
        })
        .to(
          avatarRef.current,
          {
            scale: 0.65,
            x: -220,
            duration: 0.6,
            ease: "power3.inOut",
          },
          0
        )
        .to(
          contentRef.current,
          {
            opacity: 1,
            duration: 0.4,
            pointerEvents: "auto",
          },
          "-=0.2"
        );

      /* ================= TROCA DE AVATAR ================= */
      const changeAvatar = (src) => {
        gsap.to(avatarImgRef.current, {
          opacity: 0,
          duration: 0.15,
          onComplete: () => {
            avatarImgRef.current.src = src;
            gsap.to(avatarImgRef.current, {
              opacity: 1,
              duration: 0.25,
            });
          },
        });
      };

      ScrollTrigger.create({
        trigger: "#home",
        start: "top center",
        onEnter: () => changeAvatar(avatarHome),
        onEnterBack: () => changeAvatar(avatarHome),
      });

      ScrollTrigger.create({
        trigger: "#about",
        start: "top center",
        onEnter: () => changeAvatar(avatarAbout),
        onEnterBack: () => changeAvatar(avatarAbout),
      });

      ScrollTrigger.create({
        trigger: "#projects",
        start: "top center",
        onEnter: () => changeAvatar(avatarProjects),
        onEnterBack: () => changeAvatar(avatarProjects),
      });

      ScrollTrigger.create({
        trigger: "#achievements",
        start: "top center",
        onEnter: () => changeAvatar(avatarAchievements),
        onEnterBack: () => changeAvatar(avatarAchievements),
      });

      ScrollTrigger.create({
        trigger: "#contact",
        start: "top center",
        onEnter: () => changeAvatar(avatarContact),
        onEnterBack: () => changeAvatar(avatarContact),
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="about-circle"
      onMouseEnter={() => hoverTl.current.play()}
      onMouseLeave={() => hoverTl.current.reverse()}
    >
      <div ref={avatarRef} className="about-avatar">
        <img ref={avatarImgRef} src={avatarHome} alt="Avatar" />
      </div>

      <div ref={contentRef} className="about-content">
        <h2>Sobre mim</h2>
        <p>
          Sou desenvolvedor focado em interfaces modernas, animações web e
          arquitetura de software.
        </p>
        <p>
          Trabalho com <strong>React</strong>, <strong>GSAP</strong>,{" "}
          <strong>Java</strong>, <strong>C++</strong> e sistemas embarcados,
          sempre buscando experiências interativas e código bem estruturado.
        </p>
      </div>
    </div>
  );
}
