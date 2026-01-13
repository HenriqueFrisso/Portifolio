import SoccerSimField from "./SoccerSimField";
import SoccerSimDesc from "./SoccerSimDesc";

export default function SoccerSimAchievement() {
  return (
    <div className="soccer-sim-achievement">
      <h3>⚽ Soccer Simulation 2D</h3>

      <SoccerSimDesc />

      <SoccerSimField />
    </div>
  );
}
