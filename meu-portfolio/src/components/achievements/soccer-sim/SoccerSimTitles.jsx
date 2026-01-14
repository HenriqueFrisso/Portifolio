import React, { useState } from "react";

const teamTitles = [
  {
    name: "Competição Brasileira de Robótica",
    year: 2025,
    position: "Campeão",
    ranking: ["Titãs da Robótica", "ITAndroids", "RoboCin"],
  },
  {
    name: "RoboCup",
    year: 2025,
    position: "Participante",
    ranking: ["HELIOS", "YuShan", "FRA-United"],
  },
  {
    name: "Competição Brasileira de Robótica",
    year: 2024,
    position: "Vice",
    ranking: ["RoboCin", "Titãs da Robótica"],
  },
];

const getPositionIcon = (position) => {
  switch (position) {
    case "Campeão":
      return "🏆";
    case "Vice":
      return "🥈";
    case "3º Lugar":
      return "🥉";
    default:
      return "🎖️";
  }
};

export default function SoccerSimTitles() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleDropdown = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="soccer-sim-titles">
      <h4>🏆 Títulos em Equipe:</h4>
      <ul>
        {teamTitles.map((title, i) => (
          <li key={i} className="title-item">
            {/* Ícone da posição */}
            <span className="title-icon">{getPositionIcon(title.position)}</span>

            {/* Nome do campeonato e ano */}
            <span className="title-name">
              <strong>{title.position}</strong> - {title.name} ({title.year})
            </span>

            {/* Botão para abrir ranking */}
            <button
              className={`ranking-toggle ${openIndex === i ? "open" : ""}`}
              onClick={() => toggleDropdown(i)}
            >
              ▼
            </button>

            {/* Dropdown com ranking */}
            {openIndex === i && (
              <ul className="ranking-dropdown">
                {title.ranking.map((team, j) => (
                  <li key={j}>{team}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
