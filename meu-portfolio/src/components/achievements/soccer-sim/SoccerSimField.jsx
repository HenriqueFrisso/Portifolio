import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function SoccerSimField() {
    const team1Ref = useRef([]);
    const team2Ref = useRef([]);
    const team2cbRef = useRef([]);
    const goalieref = useRef([]);
    const ballRef = useRef(null);
    const svgRef = useRef(null);

    const possession = useRef({ 
    currentPlayerIndex: 0, 
    nextPlayerIndex: 1 
    });

    const team1 = [
        { x: 250, y: 100 },
        { x: 250, y: 200 },
        { x: 250, y: 300 },
        { x: 250, y: 400 },
        { x: 250, y: 500 },
        { x: 250, y: 600 },
    ];

    const team2 = [
        { x: 350, y: 280 },
        { x: 410, y: 200 },
        { x: 420, y: 470 },
        { x: 470, y: 350 },
    ];
        const team2cb = [
        { x: 580, y: 250 },
        { x: 580, y: 450 },
    ];
        const goalie = [
        { x: 850, y: 350 },
        { x: 50, y: 350 },
    ];

    useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // --- ANIMAÇÃO TIME 1 (Subir e Descer em Bloco) ---
      gsap.to(team1Ref.current, {
        cy: "+=50", 
        duration: 2,
        repeat: -1,       
        yoyo: true,  
        ease: "sine.inOut",
        stagger: {
          each: 0.1,    
          from: "center"
        }
      });
    // --------------------------------------------------

// -------- LÓGICA DE PASSE DINÂMICO --------
      const changePossession = () => {
        possession.current.currentPlayerIndex = possession.current.nextPlayerIndex;
        possession.current.nextPlayerIndex = (possession.current.nextPlayerIndex + 1) % team2.length;
        
        gsap.delayedCall(1, changePossession);
      };

      gsap.delayedCall(1, changePossession);
      const updateBall = () => {
        if (!ballRef.current) return;
        const targetPlayer = team2Ref.current[possession.current.currentPlayerIndex];
        
        if (targetPlayer) {
          const targetX = gsap.getProperty(targetPlayer, "cx");
          const targetY = gsap.getProperty(targetPlayer, "cy");

          gsap.to(ballRef.current, {
            cx: targetX,
            cy: targetY,
            duration: 0.33,
            ease: "none"
          });
        }
      };

      gsap.ticker.add(updateBall);

    // --------------------------------------------------


      // --- ANIMAÇÃO TIME 2 (Andar aleatoriamente) ---
    team2Ref.current.forEach((player, i) => {
      const originX = team2[i].x;
      const originY = team2[i].y;
      const range = 40;

      const moveWithinRange = (el) => {
        gsap.to(el, {
          cx: originX + (Math.random() * (range * 2) - range),
          cy: originY + (Math.random() * (range * 2) - range),
          duration: 1.5 + Math.random(),
          ease: "sine.inOut",
          onComplete: () => moveWithinRange(el)
        });
      };
      moveWithinRange(player);
    });
    // --------------------------------------------------
    
      // --- ANIMAÇÃO TIME 2 (zagueiros) ---
    team2cbRef.current.forEach((player, i) => {
      const originX = team2cb[i].x;
      const originY = team2cb[i].y;
      const range = 20;

      const moveWithinRangecb = (el) => {
        gsap.to(el, {
          cx: originX + (Math.random() * (range * 2) - range),
          cy: originY + (Math.random() * (range * 2) - range),
          duration: 1.5 + Math.random(),
          ease: "sine.inOut",
          onComplete: () => moveWithinRangecb(el)
        });
      };
      moveWithinRangecb(player);
    });
    // --------------------------------------------------
    
    // --------------------------------------------------
    
      // --- ANIMAÇÃO GOLEIROS ---
    goalieref.current.forEach((player, i) => {
      const originX = goalie[i].x;
      const originY = goalie[i].y;
      const range = 15;

      const moveWithinRangeGoalie = (el) => {
        gsap.to(el, {
          cx: originX + (Math.random() * (range * 2) - range),
          cy: originY + (Math.random() * (range * 2) - range),
          duration: 1.5 + Math.random(),
          ease: "sine.inOut",
          onComplete: () => moveWithinRangeGoalie(el)
        });
      };
      moveWithinRangeGoalie(player);
    });
    // --------------------------------------------------

    }, svgRef);

    return () => ctx.revert(); // Limpeza ao desmontar o componente
  }, []);
  return (
    <div className="soccer-field">
      <svg width="100%" height="100%" viewBox="0 0 1200 700">


        {/* Linha central */}
        <line x1="600" y1="-70" x2="600" y2="770" stroke="#fff" strokeWidth="3" />

        {/* Círculo central */}
        <circle cx="600" cy="350" r="110" stroke="#fff" strokeWidth="3" fill="none" />

        {/* Área penal */}
        <rect x="0" y="150" width="180" height="400" stroke="#fff" strokeWidth="3" fill="none" />
        <rect x="1020" y="150" width="180" height="400" stroke="#fff" strokeWidth="3" fill="none" />

        {/* Pequena área */}
        <rect x="0" y="260" width="80" height="180" stroke="#fff" strokeWidth="3" fill="none" />
        <rect x="1120" y="260" width="80" height="180" stroke="#fff" strokeWidth="3" fill="none" />

        {/* Meia-lua da pequena área */}
        <path
          d="M180,300 A40,50 0 0,1 180,400"
          stroke="#fff"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M1020,300 A40,50 0 0,0 1020,400"
          stroke="#fff"
          strokeWidth="3"
          fill="none"
        />

        {/* Jogadores Time 1 (Vermelho) */}
        {team1.map((p, i) => (
          <circle
            key={`t1-${i}`}
            ref={(el) => (team1Ref.current[i] = el)}
            cx={p.x} cy={p.y} r="15"
            fill="#b12a2a" stroke="#000000" strokeWidth="1"
          />
        ))}

        {/* Jogadores Time 2 (Azul) */}
        {team2.map((p, i) => (
          <circle
            key={`t2-${i}`}
            ref={(el) => (team2Ref.current[i] = el)}
            cx={p.x} cy={p.y} r="15"
            fill="#b4bc18" stroke="#000000" strokeWidth="1"
          />
        ))}
        {team2cb.map((p, i) => (
          <circle
            key={`t2-${i}`}
            ref={(el) => (team2cbRef.current[i] = el)}
            cx={p.x} cy={p.y} r="15"
            fill="#b4bc18" stroke="#000000" strokeWidth="1"
          />
        ))}
        {goalie.map((p, i) => (
          <circle
            key={`t2-${i}`}
            ref={(el) => (goalieref.current[i] = el)}
            cx={p.x} cy={p.y} r="15"
            fill="#4b2066" stroke="#000000" strokeWidth="1"
          />
        ))}

        {/* A BOLA */}
        <circle
          ref={ballRef}
          cx={team2[0].x}
          cy={team2[0].y}
          r="8"
          fill="rgb(193, 193, 193)"
          stroke="#000000"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
