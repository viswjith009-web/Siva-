import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/Trivia.css";

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correct: 2,
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct: 1,
  },
  {
    id: 3,
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    correct: 3,
  },
  {
    id: 4,
    question: "Who wrote Romeo and Juliet?",
    options: ["Jane Austen", "Mark Twain", "William Shakespeare", "Charles Dickens"],
    correct: 2,
  },
  {
    id: 5,
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correct: 1,
  },
];

export default function Trivia({ onFinish }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);

  const question = QUIZ_QUESTIONS[currentQuestion];

  const handleAnswer = (index) => {
    if (answered) return;
    
    setSelectedAnswer(index);
    setAnswered(true);

    if (index === question.correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      onFinish({ score: score + (selectedAnswer === question.correct ? 1 : 0), total: QUIZ_QUESTIONS.length });
    }
  };

  return (
    <motion.div
      className="trivia-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="trivia-header">
        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="question-counter">
          Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}
        </p>
      </div>

      <motion.div
        className="question-content"
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h2 className="question-text">{question.question}</h2>

        <div className="options-grid">
          {question.options.map((option, index) => (
            <motion.button
              key={index}
              className={`option-button ${
                selectedAnswer === index ? "selected" : ""
              } ${
                answered && index === question.correct ? "correct" : ""
              } ${
                answered && selectedAnswer === index && index !== question.correct ? "incorrect" : ""
              }`}
              onClick={() => handleAnswer(index)}
              disabled={answered}
              whileHover={!answered ? { scale: 1.02 } : {}}
              whileTap={!answered ? { scale: 0.98 } : {}}
            >
              {option}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {answered && (
        <motion.button
          className="next-button"
          onClick={handleNext}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {currentQuestion === QUIZ_QUESTIONS.length - 1 ? "See Results" : "Next"}
        </motion.button>
      )}
    </motion.div>
  );
}
