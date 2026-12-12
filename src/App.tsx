import { useState } from "react";
import QuestionCard from "./components/QuestionCard";
import QuizEnd from "./components/QuizEnd";
import ScoreCard from "./components/ScoreCard";
import Timer from "./components/Timer";
import { questions } from "./Question";

function App() {
  let [currentQuestionId, setCurrentQuestionId] = useState(1);
  let [error, setError] = useState("");
  let [quizState, setQuizState] = useState("open");
  let [correctAnswers, setCorrectAnswers] = useState({});
  let [score, setScore] = useState(0);

  let time = 500000;

  function calculateScore() {
   
   
   let scoreCount=  questions.reduce((count, question)=>{
    console.log(correctAnswers)
        if (question.correctIndex === correctAnswers[question.id])
          return count+1
    
    return count;
   }
    ,0)
    
    setScore(scoreCount);

  }

  if (!questions[currentQuestionId-1] && quizState !== "close") {
    setQuizState("close");
    calculateScore();
  }

  if (quizState === "close" || error)
    return (
      <>  
        <div className="text-center text-6xl p-5">{error}</div>
        <QuizEnd score={score} />
      </>
    );
  else {
    return (
      <>
        <h1 className="text-center text-6xl p-5">TAKE THE QUIZ</h1>
        <Timer time={time} setError={setError} onTimeUp={() => setQuizState("close")} />
        <QuestionCard
          question={questions[currentQuestionId-1]}
          currentQuestionId={currentQuestionId}
          setCurrentQuestionId={setCurrentQuestionId}
          correctAnswers={correctAnswers}
          setCorrectAnswers={setCorrectAnswers}
        />
      </>
    );
  }
}

export default App;
