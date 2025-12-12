import { FC } from 'react';

interface HeaderProps {
  subtitle?: string;
  gradient?: boolean;
}

const Header: FC<HeaderProps> = ({
  subtitle = 'Answer all questions to see your results',
  gradient = false
}) => {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      <h1
        className={`font-serif italic text-[44px] md:text-[48px] leading-tight ${
          gradient
            ? 'bg-gradient-to-r from-[#1F4C6B] via-[#2e678b] to-[#7bb2d8] text-transparent bg-clip-text'
            : 'text-primary'
        }`}
      >
        Test Your Knowledge
      </h1>
      <div className="px-5 py-2 rounded-full bg-white shadow-pill text-[13px] text-primary/70">
        {subtitle}
      </div>
    </div>
  );
};

export default Header;

