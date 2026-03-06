import { useNavigate } from "react-router-dom";

const Score = ({ score, total }) => {
  const navigate = useNavigate();

  const percentage = Math.round((score / total) * 100);

  return (
    <div className="score-page">
      <h1>Interview Result</h1>

      <p>
        Your Score: {score} / {total}
      </p>

      <p>
        Percentage: {percentage}%
      </p>

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>

      <button onClick={() => navigate("/interview")}>
        Retry Interview
      </button>
    </div>
  );
};

export default Score;