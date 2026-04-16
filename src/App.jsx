import { useState } from 'react';
import { COURSES } from './data/index.js';
import { motion, AnimatePresence } from 'framer-motion';
import { HeroGeometric, BackgroundShapes } from './components/ui/shape-landing-hero.jsx';

const KEYS = ['a','b','c','d','e'];

function CourseCard({ course, onSelect }) {
  const weeks = course.weeks;
  const filled = Object.keys(course.data).length;
  const pct = Math.round((filled / weeks) * 100);

  return (
    <motion.div
      className="course-card"
      style={{ '--course-color': course.color, '--course-bg': course.bg }}
      onClick={() => onSelect(course)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="course-tag">{course.tag}</div>
      <div className="course-name">{course.name}</div>
      <div className="course-meta">
        <span>{filled}/{weeks} weeks</span>
        <span style={{ color: course.color }}>{pct}%</span>
      </div>
      <div className="course-progress-bar">
        <div className="course-progress-fill" style={{ width: `${pct}%`, background: course.color }} />
      </div>
    </motion.div>
  );
}

function WeekGrid({ course, selectedWeek, onSelectWeek }) {
  return (
    <aside className="week-sidebar">
      <div className="week-sidebar-label">Weeks</div>
      <div className="week-sidebar-list">
        {Array.from({ length: course.weeks }, (_, i) => {
          const w = i + 1;
          const hasData = course.data[w] && course.data[w].length > 0;
          return (
            <motion.div
              key={w}
              className={`week-item ${selectedWeek === w ? 'active' : ''}`}
              style={{ '--course-color': course.color, opacity: hasData ? 1 : 0.4 }}
              onClick={() => hasData && onSelectWeek(w)}
              whileHover={hasData ? { scale: 1.02, x: 4 } : {}}
              whileTap={hasData ? { scale: 0.98 } : {}}
            >
              <div className="week-item-num">Week {w}</div>
              <div className="week-item-count" style={{ color: hasData ? course.color : 'rgba(255,255,255,0.2)' }}>
                {hasData ? `${course.data[w].length} Q` : 'No data'}
              </div>
            </motion.div>
          );
        })}
      </div>
    </aside>
  );
}

function QuizView({ course, week }) {
  const questions = course.data[week] || [];

  if (!questions.length) {
    return (
      <div className="empty-state">
        <h3>No questions yet</h3>
        <p>Week {week} data is not available.</p>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div>
          <div className="quiz-title" style={{ color: course.color }}>
            {course.shortName} — Week {week}
          </div>
        </div>
        <span className="quiz-count-badge">{questions.length} questions</span>
      </div>

      {questions.map((q, qi) => (
        <QuestionCard key={qi} question={q} index={qi} course={course} />
      ))}
    </div>
  );
}

function QuestionCard({ question, index, course }) {
  const getOptClass = (key) => {
    const answer = question.answer;
    // Handle both string and array answer formats
    const answerArray = Array.isArray(answer) ? answer : [answer];
    return answerArray.includes(key) ? 'correct' : '';
  };

  return (
    <motion.div
      className="question-block answered"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
    >
      <div className="q-num">Question {index + 1}</div>
      <div className="q-text">{question.q}</div>
      <div className="options-list">
        {question.opts.map((opt, oi) => {
          const key = KEYS[oi];
          const cls = getOptClass(key);
          return (
            <div
              key={oi}
              className={`option-btn ${cls} disabled`}
            >
              <span className="opt-key">{key.toUpperCase()}</span>
              <span className="opt-text">{opt}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function App() {
  const [showHero, setShowHero] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedWeek, setSelectedWeek] = useState(null);

  const handleSelectCourse = (course) => {
    setSelectedCourse(course);
    setSelectedWeek(null);
  };

  const handleBack = () => {
    if (selectedWeek) {
      setSelectedWeek(null);
    } else {
      setSelectedCourse(null);
    }
  };

  // Show hero screen first
  if (showHero) {
    return (
      <div className="app-wrapper" onClick={() => setShowHero(false)} style={{ cursor: 'pointer' }}>
        <HeroGeometric 
          badge="NPTEL Quiz Platform"
          title1="Master Your"
          title2="Learning Goals"
        />
        
        <div style={{
          position: 'fixed',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 20,
          color: 'white',
          fontSize: '14px',
          opacity: 0.6,
          pointerEvents: 'none',
          fontFamily: "'DM Sans', sans-serif"
        }}>
          Click anywhere to continue
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      {/* Navbar */}
      <nav className="navbar">
        <div
          className="nav-logo"
          style={{ cursor: selectedCourse ? 'pointer' : 'default' }}
          onClick={() => { setSelectedCourse(null); setSelectedWeek(null); }}
        >
          <span>NPTEL</span>
          <span className="nav-badge">Exam Prep</span>
        </div>
        <div className="nav-right">
          {selectedCourse && (
            <span style={{ color: selectedCourse.color, fontWeight: 500 }}>
              {selectedCourse.shortName}
              {selectedWeek && ` · Week ${selectedWeek}`}
            </span>
          )}
          <span>{COURSES.length} courses</span>
        </div>
      </nav>

      {/* Main */}
      <main className="main-content">
        {selectedCourse && <BackgroundShapes />}
        <AnimatePresence mode="wait">
          {!selectedCourse && (
            <motion.div
              key="courses"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="hero">
                <h1>NPTEL Exam Prep</h1>
                <p>All MCQs with correct answers, organized week-by-week across all your courses.</p>
              </div>
              <div className="courses-section">
                <h2>Your Courses</h2>
                <div className="course-grid">
                  {COURSES.map(c => (
                    <CourseCard key={c.id} course={c} onSelect={handleSelectCourse} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {selectedCourse && (
            <motion.div
              key={`course-${selectedCourse.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="course-layout"
            >
              <WeekGrid
                course={selectedCourse}
                selectedWeek={selectedWeek}
                onSelectWeek={setSelectedWeek}
              />

              <div className="course-content">
                <div className="week-view-header">
                  <button className="back-btn" onClick={handleBack}>
                    ← {selectedWeek ? 'All Weeks' : 'All Courses'}
                  </button>
                  <div>
                    <div className="week-view-title">{selectedCourse.name}</div>
                    <div className="week-view-subtitle">
                      {selectedCourse.weeks} weeks · {Object.keys(selectedCourse.data).length} weeks available
                    </div>
                  </div>
                </div>

                {selectedWeek ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`week-${selectedWeek}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <QuizView course={selectedCourse} week={selectedWeek} />
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <div className="empty-state">
                    <h3>Select a week to start</h3>
                    <p>Click any week in the sidebar to view its MCQs with answers.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
