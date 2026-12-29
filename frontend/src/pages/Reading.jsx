import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

import "../App.css";

function Reading() {
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [checked, setChecked] = useState(false);

    const correctAnswer = "A";

    const checkAnswer = () => {
        if (!selectedAnswer) return;

        setChecked(true);
};
  return (
    <main className="reading-page">
      <section className="reading-header">
        <Link to="/dashboard" className="back-link">
          <ArrowLeft size={18} />
          Back to dashboard
        </Link>

        <motion.div
          className="reading-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="reading-icon">
            <BookOpen size={28} />
          </div>

          <div>
            <span className="section-label">READING COMPREHENSION</span>
            <h1>Let's sharpen your understanding.</h1>
            <p>
              Read carefully, think deeply, and answer the questions.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="reading-workspace">
        <motion.article
          className="passage-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="card-top">
            <div>
              <span className="small-label">TODAY'S PASSAGE</span>
              <h2>The Power of Curiosity</h2>
            </div>

            <Sparkles size={22} />
          </div>

          <p>
            Curiosity encourages people to ask questions, explore unfamiliar
            ideas, and understand the world around them. When learners are
            curious, they are more likely to investigate problems instead of
            simply accepting the first answer they find.
          </p>

          <p>
            This habit can make learning more meaningful. A curious learner
            does not only want to know <strong>what</strong> happened, but also
            wants to understand <strong>why</strong> it happened and what can
            be learned from it.
          </p>
        </motion.article>

        <motion.aside
          className="question-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span className="small-label">QUESTION 1 OF 1</span>

          <h2>
            What is one benefit of curiosity according to the passage?
          </h2>

            <div className="answer-list">

            <button
                className={`answer-option ${
                selectedAnswer === "A" ? "selected" : ""
                } ${
                checked && correctAnswer === "A" ? "correct" : ""
                }`}
                onClick={() => setSelectedAnswer("A")}
            >
                <span>A</span>
                It encourages learners to investigate problems.
            </button>

            <button
                className={`answer-option ${
                selectedAnswer === "B" ? "selected" : ""
                } ${
                checked && selectedAnswer === "B" ? "incorrect" : ""
                }`}
                onClick={() => setSelectedAnswer("B")}
            >
                <span>B</span>
                It prevents people from asking questions.
            </button>

            <button
                className={`answer-option ${
                selectedAnswer === "C" ? "selected" : ""
                } ${
                checked && selectedAnswer === "C" ? "incorrect" : ""
                }`}
                onClick={() => setSelectedAnswer("C")}
            >
                <span>C</span>
                It encourages learners to accept the first answer.
            </button>

            <button
                className={`answer-option ${
                selectedAnswer === "D" ? "selected" : ""
                } ${
                checked && selectedAnswer === "D" ? "incorrect" : ""
                }`}
                onClick={() => setSelectedAnswer("D")}
            >
                <span>D</span>
                It makes learning less meaningful.
            </button>

            </div>

            <button
                className="primary-button answer-button"
                onClick={checkAnswer}
                disabled={!selectedAnswer}
            >
                Check answer
                <CheckCircle size={18} />
            </button>
            {checked && (
            <motion.div
                className={
                selectedAnswer === correctAnswer
                    ? "answer-feedback correct-feedback"
                    : "answer-feedback incorrect-feedback"
                }
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                {selectedAnswer === correctAnswer ? (
                <>
                    <CheckCircle size={20} />
                    <div>
                    <strong>Correct!</strong>
                    <p>Great job. You understood the main idea.</p>
                    </div>
                </>
                ) : (
                <>
                    <XCircle size={20} />
                    <div>
                    <strong>Not quite.</strong>
                    <p>
                        The correct answer is A. Curiosity encourages learners
                        to investigate problems.
                    </p>
                    </div>
                </>
                )}
            </motion.div>
            )}
        </motion.aside>
      </section>
    </main>
  );
}

export default Reading;