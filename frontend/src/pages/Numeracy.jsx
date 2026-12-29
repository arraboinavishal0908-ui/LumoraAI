import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import "../App.css";

const questions = [
  {
    id: 1,
    question: "What is 25% of 200?",
    options: ["25", "40", "50", "75"],
    correctAnswer: 2,
    explanation:
      "25% means 25 out of 100. Therefore, 25% of 200 is 200 × 25 ÷ 100 = 50.",
    difficulty: "Easy",
  },

  {
    id: 2,
    question:
      "A student scores 72 marks out of 90. What percentage did the student score?",
    options: ["70%", "75%", "80%", "85%"],
    correctAnswer: 2,
    explanation:
      "Percentage = (marks obtained ÷ total marks) × 100. So, (72 ÷ 90) × 100 = 80%.",
    difficulty: "Medium",
  },

  {
    id: 3,
    question:
      "A shop gives a 20% discount on an item priced at ₹500. What is the final price?",
    options: ["₹380", "₹400", "₹420", "₹450"],
    correctAnswer: 1,
    explanation:
      "20% of ₹500 is ₹100. Subtracting the discount gives ₹500 − ₹100 = ₹400.",
    difficulty: "Medium",
  },

  {
    id: 4,
    question:
      "A number is increased by 20% and becomes 240. What was the original number?",
    options: ["180", "200", "220", "240"],
    correctAnswer: 1,
    explanation:
      "After a 20% increase, the number becomes 120% of the original. Therefore, original = 240 ÷ 1.2 = 200.",
    difficulty: "Hard",
  },
];

function Numeracy() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];

  const handleAnswer = (index) => {
    if (answered) return;

    setSelectedAnswer(index);
    setAnswered(true);

    if (index === question.correctAnswer) {
      setScore((previousScore) => previousScore + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswered(false);
    setFinished(false);
  };

  const getPerformanceLevel = () => {
    const percentage = (score / questions.length) * 100;

    if (percentage >= 75) {
      return "Advanced";
    }

    if (percentage >= 50) {
      return "Intermediate";
    }

    return "Foundation";
  };

  if (finished) {
    return (
      <main className="learning-page">
        <div className="learning-container">

          <button
            type="button"
            className="back-link"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </button>

          <div className="result-card">

            <div className="result-icon">
              <CheckCircle2 size={40} />
            </div>

            <span className="section-label">
              NUMERACY COMPLETE
            </span>

            <h1>Nice work! 🧮</h1>

            <p>
              You completed the numeracy activity.
            </p>

            <div className="score-display">
              <strong>
                {score}/{questions.length}
              </strong>

              <span>
                Correct answers
              </span>
            </div>

            <div className="performance-level">
              <span>Current level</span>
              <strong>{getPerformanceLevel()}</strong>
            </div>

            <div className="result-actions">

              <button
                type="button"
                className="primary-button"
                onClick={restartQuiz}
              >
                Try again
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => navigate("/dashboard")}
              >
                Dashboard
              </button>

            </div>

          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="learning-page">

      <div className="learning-container">

        {/* Back button */}

        <button
          type="button"
          className="back-link"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </button>


        {/* Header */}

        <div className="learning-header">

          <div className="learning-icon">
            <Calculator size={28} />
          </div>

          <span className="section-label">
            NUMERACY
          </span>

          <h1>
            Build your mathematical thinking.
          </h1>

          <p>
            Practice percentages, calculations, and real-world
            mathematical problems.
          </p>

        </div>


        {/* Progress */}

        <div className="question-progress">

          <div>

            <span>
              QUESTION {currentQuestion + 1} OF {questions.length}
            </span>

            <strong>
              {score} correct
            </strong>

          </div>

          <div className="progress-track">

            <div
              className="progress-bar"
              style={{
                width: `${
                  ((currentQuestion + 1) /
                    questions.length) *
                  100
                }%`,
              }}
            />

          </div>

        </div>


        {/* Difficulty */}

        <div className="difficulty-badge">
          {question.difficulty}
        </div>


        {/* Question Card */}

        <div className="question-card">

          <h2>
            {question.question}
          </h2>


          {/* Answer options */}

          <div className="answer-options">

            {question.options.map((option, index) => {

              const isSelected =
                selectedAnswer === index;

              const isCorrect =
                index === question.correctAnswer;

              let className = "answer-option";

              if (answered && isCorrect) {
                className += " correct";
              }

              if (
                answered &&
                isSelected &&
                !isCorrect
              ) {
                className += " incorrect";
              }

              if (
                !answered &&
                isSelected
              ) {
                className += " selected";
              }

              return (
                <button
                  type="button"
                  key={index}
                  className={className}
                  onClick={() => handleAnswer(index)}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span>
                    {option}
                  </span>
                </button>
              );
            })}

          </div>


          {/* Explanation */}

          {answered && (
            <div className="answer-explanation">

              {selectedAnswer ===
              question.correctAnswer ? (
                <strong>
                  Correct! 🎉
                </strong>
              ) : (
                <strong>
                  Not quite.
                </strong>
              )}

              <p>
                {question.explanation}
              </p>

            </div>
          )}


          {/* Next button */}

          {answered && (
            <button
              type="button"
              className="primary-button"
              onClick={handleNext}
            >
              {currentQuestion ===
              questions.length - 1
                ? "Finish"
                : "Next question"}

              <ArrowRight size={18} />
            </button>
          )}

        </div>

      </div>

    </main>
  );
}

export default Numeracy;