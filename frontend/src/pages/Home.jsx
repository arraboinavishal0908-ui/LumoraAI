import { ArrowRight, Brain, Sparkles, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

import "../App.css";

function Home() {
  return (
    <main>
      <Navbar />

      <section className="hero-section">
        <div className="hero-content">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles size={16} />
            AI-powered learning
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Learn smarter.
            <br />
            <span>Grow brighter.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            LumoraAI adapts to the way you learn, helping you build
            stronger reading, reasoning, numeracy, and problem-solving skills.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/login" className="primary-button">
              Start learning
              <ArrowRight size={18} />
            </Link>

            <a href="#features" className="secondary-button">
              Explore LumoraAI
            </a>
          </motion.div>

          <div className="hero-trust">
            <div>
              <strong>4</strong>
              <span>Learning areas</span>
            </div>

            <div>
              <strong>AI</strong>
              <span>Personalized paths</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Learning support</span>
            </div>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="orb orb-one" />
          <div className="orb orb-two" />

          <div className="learning-card">
            <div className="card-top">
              <div>
                <span className="small-label">YOUR LEARNING PATH</span>
                <h3>Today's focus</h3>
              </div>

              <div className="ai-icon">
                <Sparkles size={20} />
              </div>
            </div>

            <div className="focus-item active">
              <div className="focus-icon">
                <Brain size={19} />
              </div>

              <div>
                <strong>Reading comprehension</strong>
                <span>Continue your journey</span>
              </div>

              <ArrowRight size={17} />
            </div>

            <div className="focus-item">
              <div className="focus-icon">
                <Target size={19} />
              </div>

              <div>
                <strong>Logical reasoning</strong>
                <span>Recommended next</span>
              </div>

              <ArrowRight size={17} />
            </div>

            <div className="progress-area">
              <div>
                <span>Daily progress</span>
                <strong>68%</strong>
              </div>

              <div className="progress-track">
                <div className="progress-bar" />
              </div>
            </div>

            <div className="streak">
              <Zap size={18} />
              <span>
                <strong>7 day streak</strong> — keep going!
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="section-label">BUILT FOR BETTER LEARNING</span>

          <h2>More than a quiz platform.</h2>

          <p>
            LumoraAI turns practice into an adaptive learning experience.
          </p>
        </div>

        <div className="feature-grid">
          <FeatureCard
            icon={<Brain />}
            title="Adaptive learning"
            text="Questions evolve with your performance so your learning stays challenging but achievable."
          />

          <FeatureCard
            icon={<Target />}
            title="Personalized paths"
            text="Focus your time on the skills that need the most attention."
          />

          <FeatureCard
            icon={<Sparkles />}
            title="AI-powered guidance"
            text="Get intelligent recommendations designed around your learning journey."
          />
        </div>
      </section>

      <section className="cta-section" id="how-it-works">
        <div>
          <span className="section-label">YOUR JOURNEY STARTS HERE</span>

          <h2>Turn curiosity into progress.</h2>

          <p>Practice. Understand. Improve. Repeat.</p>
        </div>

        <Link to="/login" className="primary-button">
          Begin your journey
          <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="footer">
        <div className="brand">
          <span className="brand-mark">
            <Sparkles size={15} />
          </span>

          Lumora<span>AI</span>
        </div>

        <span>Learn with intelligence.</span>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <motion.div
      className="feature-card"
      whileHover={{ y: -7 }}
      transition={{ duration: 0.2 }}
    >
      <div className="feature-icon">{icon}</div>

      <h3>{title}</h3>

      <p>{text}</p>
    </motion.div>
  );
}

export default Home;