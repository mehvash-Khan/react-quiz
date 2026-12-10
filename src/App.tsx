import { useState } from "react";
import QuestionCard from "./components/QuestionCard";
import QuizEnd from "./components/QuizEnd";
import ScoreCard from "./components/ScoreCard";
import Timer from "./components/Timer";
import { questions } from "./Question";

localStorage.setItem("score", JSON.stringify(0));

function App() {
  let [questionIndex, setQuestionIndex] = useState(0);
  let [error, setError] = useState(null);
  let [quizState,setQuizState] =useState("open")
  let time = 15;

  if (!questions[questionIndex]) {
    setQuizState("close");
  }

  if (quizState === "close")
    return (
      <QuizEnd />
    );
  else {
    return (
      <>
        <h1 className="text-center text-6xl p-5">TAKE THE QUIZ</h1>
        <Timer time={15} onTimeUp={()=> setQuizState("close")} />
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
