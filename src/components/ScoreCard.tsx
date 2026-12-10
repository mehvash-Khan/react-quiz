export default function ScoreCard() {
  let score: number = Number(JSON.parse(localStorage.getItem("score")));
  return <h3 className="text-center text-6xl p-5">Your score - {score}</h3>;
}
