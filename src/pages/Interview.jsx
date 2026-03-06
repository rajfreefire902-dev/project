import { useState } from "react";
import QuestionCard from "../components/QuestionCard";
import MicRecorder from "../components/MicRecorder";
import ScoreCard from "../components/ScoreCard";

const Interview = () => {

  const questions = [
    "Explain what a JavaScript closure is.",
    "What is the difference between let, var and const?",
    "Explain the concept of REST APIs.",
    "What is React Virtual DOM?",
    "Explain time complexity."
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (answer) => {
    const updated = [...answers, answer];
    setAnswers(updated);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <ScoreCard
        score={answers.length}
        totalQuestions={questions.length}
      />
    );
  }

  return (
    <div className="interview-page">
      <QuestionCard
        question={questions[currentQuestion]}
        number={currentQuestion + 1}
        total={questions.length}
      />

      <MicRecorder onAnswer={handleAnswer} />
    </div>
  );
};

export default Interview;