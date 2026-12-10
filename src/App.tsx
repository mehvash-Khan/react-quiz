import { useState } from "react";
import QuestionCard from "./components/QuestionCard";
import ScoreCard from "./components/ScoreCard";
import Timer from "./components/Timer";
import { questions } from "./Question";

localStorage.setItem("score", JSON.stringify(0));

function App() {
  let [questionIndex, setQuestionIndex] = useState(0);
  let [error, setError] = useState(null);
  let quizState: string = "open";
  let time = 15;

  if (!questions[questionIndex]) {
    quizState = "close";
  }

  if (quizState === "close")
    return (
      <>
        <div>
          <h1 className="text-center text-6xl p-5">QUIZ FINISHED</h1>
          <ScoreCard />
        </div>
      </>
    );
  else {
    return (
      <>
        <h1 className="text-center text-6xl p-5">TAKE THE QUIZ</h1>
        <Timer time={15} />
        <QuestionCard
          question={questions[questionIndex]}
          questionIndex={questionIndex}
          setQuestionIndex={setQuestionIndex}
        />
      </>
    );
  }
}

export default App;
