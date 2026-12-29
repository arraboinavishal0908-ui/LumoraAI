import {
  ArrowRight,
  Brain,
  Flame,
  Sparkles,
  Target,
  Trophy,
  Lightbulb,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <main className="dashboard-page">

      {/* Navbar */}
      <Navbar />

      {/* Dashboard content */}
      <section className="dashboard-content">

        {/* Welcome section */}
        <motion.div
          className="welcome"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-label">
              YOUR LEARNING SPACE
            </span>

            <h1>
              Ready to learn?
              <span className="gradient-text">
                {" "}Let's grow. ✨
              </span>
            </h1>

            <p>
              Pick up where you left off and keep your learning
              momentum going.
            </p>
          </div>

          {/* Streak */}
          <motion.div
            className="streak-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <div className="streak-icon">
              <Flame size={25} />
            </div>

            <div>
              <strong>7 days</strong>
              <span>Learning streak</span>
            </div>
          </motion.div>
        </motion.div>


        {/* Main dashboard cards */}
        <div className="dashboard-grid">

          {/* Reading recommendation */}
          <motion.div
            className="main-learning-card"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -5 }}
          >
            <div className="card-heading">

              <div>
                <span className="small-label">
                  RECOMMENDED FOR YOU
                </span>

                <h2>
                  Reading comprehension
                </h2>
              </div>

              <div className="dashboard-card-icon">
                <Brain size={23} />
              </div>

            </div>

            <p>
              Continue strengthening your understanding,
              vocabulary, and critical thinking skills.
            </p>


            {/* Progress */}
            <div className="dashboard-progress">

              <div>
                <span>Progress</span>
                <strong>68%</strong>
              </div>

              <div className="progress-track">
                <motion.div
                  className="progress-bar"
                  initial={{ width: 0 }}
                  animate={{ width: "68%" }}
                  transition={{
                    duration: 1,
                    delay: 0.5,
                  }}
                />
              </div>

            </div>


            {/* Reading button */}
            <button
              type="button"
              className="primary-button"
              onClick={() => navigate("/reading")}
            >
              Continue learning
              <ArrowRight size={18} />
            </button>

          </motion.div>


          {/* Progress statistics */}
          <motion.div
            className="stats-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -5 }}
          >

            <div className="stat-icon">
              <Trophy size={22} />
            </div>

            <span className="small-label">
              YOUR PROGRESS
            </span>

            <h2>24</h2>

            <p>
              Questions completed
            </p>

            <div className="mini-stat">
              <Target size={17} />
              <span>82% accuracy</span>
            </div>

          </motion.div>

        </div>


        {/* Learning areas */}
        <section className="dashboard-section">

          <motion.div
            className="section-heading left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <span className="section-label">
              LEARNING AREAS
            </span>

            <h2>
              Build your skills
            </h2>

            <p>
              Explore different areas and strengthen the skills
              that matter most.
            </p>

          </motion.div>


          <div className="learning-grid">

            {/* Reading */}
            <LearningCard
              icon={<Brain />}
              title="Reading"
              description="Understand, analyze, and interpret."
              onClick={() => navigate("/reading")}
            />


            {/* Logical reasoning */}
            <LearningCard
              icon={<Target />}
              title="Logical reasoning"
              description="Strengthen your reasoning ability."
              onClick={() => navigate("/logic")}
            />


            {/* Numeracy */}
            <LearningCard
              icon={<Sparkles />}
              title="Numeracy"
              description="Build mathematical foundations."
              onClick={() => navigate("/numeracy")}
            />


            {/* Critical thinking */}
            <LearningCard
              icon={<Lightbulb />}
              title="Critical thinking"
              description="Question, evaluate, and think deeper."
              onClick={() => navigate("/critical-thinking")}
            />

          </div>

        </section>


        {/* AI Recommendation */}
        <motion.section
          className="ai-recommendation"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <div className="ai-recommendation-icon">
            <Sparkles size={25} />
          </div>


          <div className="ai-recommendation-content">

            <span className="small-label">
              LUMORAAI RECOMMENDS
            </span>

            <h2>
              Your next best step
            </h2>

            <p>
              You've been doing well with reading. Try a logical
              reasoning activity next to strengthen your
              problem-solving skills.
            </p>

          </div>


          <button
            type="button"
            className="recommendation-button"
            onClick={() => navigate("/logic")}
          >
            Try it
            <ArrowRight size={17} />
          </button>

        </motion.section>

      </section>

    </main>
  );
}


/* --------------------------------
   Learning Card
-------------------------------- */

function LearningCard({
  icon,
  title,
  description,
  onClick,
}) {
  return (
    <motion.div
      className="learning-card"
      whileHover={{ y: -7 }}
      transition={{ duration: 0.2 }}
    >

      <div className="learning-card-icon">
        {icon}
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {description}
      </p>

      <button
        type="button"
        className="learning-card-link"
        onClick={onClick}
      >
        Explore
        <ArrowRight size={16} />
      </button>

    </motion.div>
  );
}


export default Dashboard;