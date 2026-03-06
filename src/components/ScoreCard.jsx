import { useNavigate } from "react-router-dom";
import "../styles/ScoreCard.css";

const ScoreCard = ({ score, totalQuestions }) => {
  const navigate = useNavigate();

  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="score-card">
      <h2>Interview Result</h2>

      <div className="score-details">
        <p>
          <strong>Score:</strong> {score} / {totalQuestions}
        </p>

        <p>
          <strong>Percentage:</strong> {percentage}%
        </p>

        {percentage >= 70 && <p className="result good">Great Job! 🎉</p>}
        {percentage >= 40 && percentage < 70 && (
          <p className="result average">Good attempt 👍</p>
        )}
        {percentage < 40 && (
          <p className="result bad">Needs improvement 💪</p>
        )}
      </div>

      <div className="score-actions">
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>

        <button onClick={() => navigate("/interview")}>
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ScoreCard;