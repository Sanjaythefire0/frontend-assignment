import { FC, useMemo } from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  total: number;
  current: number;
}

const ProgressBar: FC<ProgressBarProps> = ({ total, current }) => {
  const segments = useMemo(() => Array.from({ length: total }), [total]);

  return (
    <div className="w-full max-w-3xl px-6">
      <div className="flex gap-2 items-center">
        {segments.map((_, index) => {
          const isActive = index <= current;
          return (
            <div key={index} className="flex-1">
              <div className="h-[2px] bg-[#dbe7ef] rounded-full relative overflow-hidden">
                {isActive && (
                  <motion.div
                    layoutId="progress-fill"
                    className="absolute inset-0 bg-primary h-[3px]"
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;

