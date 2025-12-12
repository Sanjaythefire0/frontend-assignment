import { FC } from 'react';
import { motion } from 'framer-motion';

interface NavigationButtonsProps {
  onPrev: () => void;
  onNext: () => void;
  disablePrev?: boolean;
  disableNext?: boolean;
  isLast?: boolean;
  onSubmit?: () => void;
}

const iconClass = 'w-4 h-4 text-primary';

const NavigationButtons: FC<NavigationButtonsProps> = ({
  onPrev,
  onNext,
  disablePrev,
  disableNext,
  isLast,
  onSubmit
}) => {
  return (
    <div className="flex items-center justify-end gap-3 mt-6">
      <motion.button
        type="button"
        aria-label="Previous question"
        onClick={onPrev}
        disabled={disablePrev}
        whileHover={disablePrev ? {} : { scale: 1.06 }}
        whileTap={{ scale: 0.98 }}
        className="w-9 h-9 rounded-full bg-primary-soft hover:bg-primary flex items-center justify-center shadow-pill hover:shadow-lg hover:ring-2 hover:ring-primary/30 hover:ring-offset-2 hover:ring-offset-white disabled:opacity-40 disabled:hover:bg-primary-soft transition-all group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 text-primary group-hover:text-white transition-colors">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </motion.button>

      {!isLast && (
        <motion.button
          type="button"
          aria-label="Next question"
          onClick={onNext}
          disabled={disableNext}
          whileHover={{ scale: disableNext ? 1 : 1.06 }}
          whileTap={{ scale: 0.98 }}
          className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-lg ring-2 ring-primary/30 ring-offset-2 ring-offset-white disabled:opacity-40 transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="white" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </motion.button>
      )}

      {isLast && onSubmit && (
        <motion.button
          type="button"
          onClick={onSubmit}
          aria-label="Submit quiz"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-2 rounded-lg bg-primary-soft text-primary font-medium shadow-pill"
        >
          Submit
        </motion.button>
      )}
    </div>
  );
};

export default NavigationButtons;

