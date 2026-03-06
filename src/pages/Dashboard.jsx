import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const startInterview = () => {
    navigate("/interview");
  };

  return (
    <div className="dashboard">
      <h1>AI Interview Practice</h1>

      <p>
        Practice technical interviews using AI-generated questions and voice
        interaction.
      </p>

      <button onClick={startInterview}>
        Start Interview
      </button>
    </div>
  );
};

export default Dashboard;