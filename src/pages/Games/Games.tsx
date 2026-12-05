import { useNavigate } from "react-router";
import "./Games.scss";
import WarriorSprite from "../../assets/sprites/Warrior.gif";

interface GameEntry {
  title: string;
  spriteSrc: string;
  route: string;
}

// Add more entries here as new games are created.
const games: GameEntry[] = [
  { title: "EleMENTAL", spriteSrc: WarriorSprite, route: "/game" },
];

function Games() {
  const navigate = useNavigate();

  return (
    <div id="Games">
      <div className="games-container">
        <p className="games-title">My Games</p>
        <div className="games-grid">
          {games.map((game) => (
            <button
              key={game.title}
              className="game-card"
              onClick={() => navigate(game.route)}
            >
              <img className="game-sprite" src={game.spriteSrc} alt={`${game.title} sprite`} />
              <span className="game-label">{game.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Games;
