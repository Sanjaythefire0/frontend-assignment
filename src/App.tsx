import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { questions } from './data/questions';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';

const App = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(
    Array(questions.length).fill(null)
  );
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (questionIndex: number, optionIndex: number) => {
    setAnswers(prev => {
      const next = [...prev];
      next[questionIndex] = optionIndex;
      return next;
    });
  };

  const handleNext = () => {
    setCurrent(prev => Math.min(prev + 1, questions.length - 1));
  };

  const handlePrev = () => {
    setCurrent(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    setShowResult(true);
  };

  const handleRestart = () => {
    setAnswers(Array(questions.length).fill(null));
    setCurrent(0);
    setShowResult(false);
  };

  const score = useMemo(() => {
    return answers.reduce((total, answer, idx) => {
      if (answer === questions[idx].correctIndex) return total + 1;
      return total;
    }, 0);
  }, [answers]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 md:py-16">
      <div className="w-full max-w-[1220px]">
        <motion.div
          layout
          className="relative bg-white rounded-5xl shadow-card px-6 py-10 md:px-16 md:py-14"
        >
          {/* Best of Luck bubble + PAW GIF (only on first question) */}
          {!showResult && current === 0 && (
            <div className="absolute -left-16 bottom-2 md:-left-20 md:bottom-4 flex flex-col items-center gap-2 select-none pointer-events-none z-20">

              {/* Bubble ABOVE paw */}
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut', delay: 0.25 }}
                className="relative w-[196px] h-[96px] bg-white/95 shadow-lg rounded-[14px] text-[14px] border border-[#bcd8e6]/80 backdrop-blur-sm text-primary/80 pointer-events-auto flex items-center justify-center"
              >
                Best of Luck!

                {/* bubble arrow */}
                <span
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border border-[#bcd8e6]/80 border-t-0 border-l-0 rotate-45 shadow-[0_4px_8px_rgba(0,0,0,0.08)]"
                  aria-hidden="true"
                />
              </motion.div>

              {/* Paw GIF BELOW bubble */}
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.92, rotate: -6 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 18,
                  bounce: 0.32,
                  duration: 0.7
                }}
                aria-hidden="true"
              >
                <img
                  src="/paw.gif"
                  alt=""
                  aria-hidden="true"
                  className="w-[173px] h-[173px] drop-shadow-[0_14px_32px_rgba(31,76,107,0.18)]"
                />
              </motion.div>

            </div>
          )}

          {/* QUIZ + RESULT SCREENS */}
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <QuizPage
                  questions={questions}
                  current={current}
                  answers={answers}
                  onSelect={handleSelect}
                  onPrev={handlePrev}
                  onNext={handleNext}
                  onSubmit={handleSubmit}
                />
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <ResultPage score={score} total={questions.length} onRestart={handleRestart} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default App;
