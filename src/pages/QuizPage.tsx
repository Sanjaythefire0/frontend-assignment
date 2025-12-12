import { FC } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Question } from '../data/questions';
import Header from '../components/Header';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import OptionButton from '../components/OptionButton';
import NavigationButtons from '../components/NavigationButtons';

interface QuizPageProps {
  questions: Question[];
  current: number;
  answers: Array<number | null>;
  onSelect: (questionIndex: number, optionIndex: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

const QuizPage: FC<QuizPageProps> = ({
  questions,
  current,
  answers,
  onSelect,
  onPrev,
  onNext,
  onSubmit
}) => {
  const question = questions[current];
  const isLast = current === questions.length - 1;

  return (
    <div className="flex flex-col items-center gap-10">
      <Header gradient={current === 0} />
      <ProgressBar total={questions.length} current={current} />

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="w-full max-w-3xl flex flex-col gap-5"
          role="radiogroup"
          aria-label={`Question ${current + 1}`}
        >
          <QuestionCard number={current + 1} text={question.text} />

          <div className="flex flex-col gap-3">
            {question.options.map((option, idx) => (
              <OptionButton
                key={option}
                label={option}
                isSelected={answers[current] === idx}
                onClick={() => onSelect(current, idx)}
              />
            ))}
          </div>

          <NavigationButtons
            onPrev={onPrev}
            onNext={onNext}
            onSubmit={onSubmit}
            isLast={isLast}
            disablePrev={current === 0}
            disableNext={false}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default QuizPage;

