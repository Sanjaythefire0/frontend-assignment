import { FC } from 'react';

interface QuestionCardProps {
  number: number;
  text: string;
}

const QuestionCard: FC<QuestionCardProps> = ({ number, text }) => {
  return (
    <div className="w-full bg-primary-soft rounded-2xl py-3.5 px-5 md:py-4 md:px-6 text-center text-primary shadow-sm">
      <p className="text-[15px] md:text-[15px] font-medium">{`${number}. ${text}`}</p>
    </div>
  );
};

export default QuestionCard;

