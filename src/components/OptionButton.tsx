import { FC } from 'react';
import { motion } from 'framer-motion';

interface OptionButtonProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

const OptionButton: FC<OptionButtonProps> = ({ label, isSelected, onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.005 }}
      whileTap={{ scale: 0.995 }}
      type="button"
      role="radio"
      aria-checked={isSelected}
      onClick={onClick}
      className={`w-full text-center py-4 md:py-[18px] px-4 rounded-2xl border option-shadow transition-colors duration-200 ease-soft-out focus-visible:ring-2 focus-visible:ring-primary/30 ${
        isSelected
          ? 'bg-primary-soft/90 text-primary border-primary/10'
          : 'bg-white text-primary/80 border-option-border hover:bg-primary-soft/60'
      }`}
    >
      <span className="text-[15px] md:text-base font-medium">{label}</span>
    </motion.button>
  );
};

export default OptionButton;

