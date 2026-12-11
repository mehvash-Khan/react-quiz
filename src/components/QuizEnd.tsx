import ScoreCard from "./ScoreCard";

export default function QuizEnd({ score }) {
  return (
    <div>
      <h1 className="text-center text-6xl p-5">QUIZ FINISHED</h1>
      <ScoreCard score={score} />
    </div>
  );
}
