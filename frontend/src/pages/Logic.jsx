import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  getQuestions,
  submitAttempt,
} from "../services/api";

import "../App.css";

function Logic() {
  const navigate = useNavigate();

  // -----------------------------
  // State
  // -----------------------------

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const [score, setScore] = useState(0);

  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");

  const [nextDifficulty, setNextDifficulty] = useState(null);

  // -----------------------------
  // Load questions
  // -----------------------------

  useEffect(() => {
    async function loadQuestions() {
      try {
        setLoading(true);
        setError("");

        const data = await getQuestions();

        setQuestions(data);
      } catch (error) {
        console.error("Failed to load questions:", error);

        setError(
          error.message || "Failed to load questions"
        );
      } finally {
        setLoading(false);
      }
    }

    loadQuestions();
  }, []);

  // -----------------------------
  // Loading state
  // -----------------------------

  if (loading) {
    return (
      <main className="learning-page">
        <div className="learning-container">
          <div className="question-card">
            <h2>
              Loading your learning activity...
            </h2>

            <p>
              LumoraAI is preparing your questions.
            </p>
          </div>
        </div>
      </main>
    );
  }

  // -----------------------------
  // Error state
  // -----------------------------

  if (error) {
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

          <div className="question-card">

            <h2>
              We couldn't load your questions.
            </h2>

            <p>{error}</p>

            <button
              type="button"
              className="primary-button"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>

          </div>
        </div>
      </main>
    );
  }

  // -----------------------------
  // No questions
  // -----------------------------

  if (questions.length === 0) {
    return (
      <main className="learning-page">
        <div className="learning-container">

          <div className="question-card">

            <h2>
              No questions available yet.
            </h2>

            <p>
              LumoraAI couldn't find any questions
              for this learning area.
            </p>

            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate("/dashboard")}
            >
              Back to dashboard
            </button>

          </div>
        </div>
      </main>
    );
  }

  // -----------------------------
  // Current question
  // -----------------------------

  const question = questions[currentQuestion];

  // Convert backend fields into an array
  const options = [
    question.option_a,
    question.option_b,
    question.option_c,
    question.option_d,
  ];

  const answerLetters = ["A", "B", "C", "D"];

  // -----------------------------
  // Submit answer
  // -----------------------------

  const handleAnswer = async (index) => {
    // Prevent selecting another answer
    // while submitting or after answering
    if (answered || submitting) {
      return;
    }

    const selectedAnswerLetter =
      answerLetters[index];

    setSelectedAnswer(index);
    setSubmitting(true);
    setError("");

    try {
      const result = await submitAttempt({
        question_id: question.id,
        selected_answer: selectedAnswerLetter,
      });

      // Backend decides whether answer is correct
      if (result.attempt.is_correct) {
        setScore(
          (previousScore) => previousScore + 1
        );
      }

      // Backend recommends next difficulty
      setNextDifficulty(
        result.next_difficulty
      );

      setAnswered(true);

    } catch (error) {
      console.error(
        "Failed to submit answer:",
        error
      );

      setError(
        error.message ||
        "Failed to submit your answer."
      );

      // Don't mark question as answered
      // if API submission failed
      setSelectedAnswer(null);

    } finally {
      setSubmitting(false);
    }
  };

  // -----------------------------
  // Next question
  // -----------------------------

  const handleNext = () => {
    if (
      currentQuestion <
      questions.length - 1
    ) {
      setCurrentQuestion(
        (previous) => previous + 1
      );

      setSelectedAnswer(null);
      setAnswered(false);
      setNextDifficulty(null);
      setError("");

    } else {
      setFinished(true);
    }
  };

  // -----------------------------
  // Restart
  // -----------------------------

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswered(false);
    setFinished(false);
    setNextDifficulty(null);
    setError("");
  };

  // -----------------------------
  // Finished screen
  // -----------------------------

  if (finished) {
    return (
      <main className="learning-page">

        <div className="learning-container">

          <button
            className="back-link"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </button>

          <div className="result-card">

            <div className="result-icon">
              <CheckCircle2 size={40} />
            </div>

            <span className="section-label">
              LOGICAL REASONING COMPLETE
            </span>

            <h1>
              Great work! 🧠
            </h1>

            <p>
              You completed the logical reasoning
              activity.
            </p>

            <div className="score-display">

              <strong>
                {score}/{questions.length}
              </strong>

              <span>
                Correct answers
              </span>

            </div>

            <div className="result-actions">

              <button
                className="primary-button"
                onClick={restartQuiz}
              >
                Try again
              </button>

              <button
                className="secondary-button"
                onClick={() =>
                  navigate("/dashboard")
                }
              >
                Dashboard
              </button>

            </div>

          </div>
        </div>
      </main>
    );
  }

  // -----------------------------
  // Determine answer styling
  // -----------------------------

  return (
    <main className="learning-page">

      <div className="learning-container">

        {/* Back button */}

        <button
          className="back-link"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </button>

        {/* Header */}

        <div className="learning-header">

          <div className="learning-icon">
            <Brain size={28} />
          </div>

          <span className="section-label">
            LOGICAL REASONING
          </span>

          <h1>
            Train your reasoning skills.
          </h1>

          <p>
            Analyze information, identify patterns,
            and choose the strongest conclusion.
          </p>

        </div>

        {/* Progress */}

        <div className="question-progress">

          <div>

            <span>
              QUESTION {currentQuestion + 1} OF{" "}
              {questions.length}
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

        {/* Question Card */}

        <div className="question-card">

          <h2>
            {question.question}
          </h2>

          {/* Options */}

          <div className="answer-options">

            {options.map((option, index) => {

              const selectedLetter =
                answerLetters[index];

              const isSelected =
                selectedAnswer === index;

              const isCorrect =
                answered &&
                selectedLetter ===
                  question.correct_answer;

              const isIncorrect =
                answered &&
                isSelected &&
                selectedLetter !==
                  question.correct_answer;

              let className =
                "answer-option";

              if (isCorrect) {
                className += " correct";
              }

              if (isIncorrect) {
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
                  key={index}
                  type="button"
                  className={className}
                  onClick={() =>
                    handleAnswer(index)
                  }
                  disabled={
                    answered || submitting
                  }
                >

                  <span className="option-letter">
                    {selectedLetter}
                  </span>

                  <span>
                    {option}
                  </span>

                </button>
              );
            })}

          </div>

          {/* Submission error */}

          {error && (
            <div className="answer-explanation">

              <strong>
                Something went wrong.
              </strong>

              <p>
                {error}
              </p>

            </div>
          )}

          {/* Answer result */}

          {answered && (
            <div className="answer-explanation">

              {selectedAnswer !== null &&
              answerLetters[selectedAnswer] ===
                question.correct_answer ? (
                <strong>
                  Correct! 🎉
                </strong>
              ) : (
                <strong>
                  Not quite.
                </strong>
              )}

              <p>
                The correct answer is{" "}
                <strong>
                  {question.correct_answer}
                </strong>.
              </p>

              {nextDifficulty && (
                <p>
                  LumoraAI recommends{" "}
                  <strong>
                    {nextDifficulty}
                  </strong>{" "}
                  difficulty next.
                </p>
              )}

            </div>
          )}

          {/* Submitting */}

          {submitting && (
            <p>
              Checking your answer...
            </p>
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

export default Logic;