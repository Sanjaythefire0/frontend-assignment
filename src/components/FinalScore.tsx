import { FC } from 'react';
import { motion } from 'framer-motion';

interface FinalScoreProps {
  score: number;
  total: number;
  onRestart: () => void;
}

const FinalScore: FC<FinalScoreProps> = ({ score, total, onRestart }) => {
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="flex flex-col items-center justify-center text-center gap-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="px-6 py-2 rounded-full bg-white shadow-pill text-[13px] text-primary/70"
      >
        Keep Learning!
      </motion.div>

      <div className="flex flex-col items-center gap-2">
        <h2 className="text-primary text-3xl font-serif">Your Final score is</h2>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-primary font-serif text-[90px] leading-none"
        >
          {percentage}%
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={onRestart}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-4 px-6 py-2.5 rounded-lg bg-primary-soft text-primary font-medium shadow-pill"
      >
        Start Again
      </motion.button>
    </div>
  );
};

export default FinalScore;

