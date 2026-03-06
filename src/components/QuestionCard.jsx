import "../styles/QuestionCard.css";

const QuestionCard = ({ question, index }) => {

  return (
    <div className="question-card">

      <h3>
        Question {index + 1}
      </h3>

      <p>
        {question}
      </p>

    </div>
  );
};

export default QuestionCard;