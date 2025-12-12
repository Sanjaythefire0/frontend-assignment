import { FC } from 'react';
import FinalScore from '../components/FinalScore';

interface ResultPageProps {
  score: number;
  total: number;
  onRestart: () => void;
}

const ResultPage: FC<ResultPageProps> = ({ score, total, onRestart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[540px]">
      <FinalScore score={score} total={total} onRestart={onRestart} />
    </div>
  );
};

export default ResultPage;

