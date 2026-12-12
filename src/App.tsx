import { useState } from "react";
import QuestionCard from "./components/QuestionCard";
import QuizEnd from "./components/QuizEnd";


import Timer from "./components/Timer";
import { questions } from "./Question";

function App() {


  let [currentQuestionId, setCurrentQuestionId] = useState(1);

  type Status = 'open' | 'close' | 'timeUp' | 'error';
  let [quizState, setQuizState] = useState<Status>("open");
  let [correctAnswers, setCorrectAnswers] = useState({});
  

  let time = 100000;

  function calculateScore() {

   let scoreCount=  questions.reduce((count, question)=>{
        if (question.correctIndex === correctAnswers[question.id])
          return count+1
    
    return count;
   }
    ,0)
    return scoreCount;
  }

  if (!questions[currentQuestionId-1] && quizState !== "close") {
    setQuizState("close");
    calculateScore();
  }

  if (quizState === "close")
  {
  
    return (
      <>  
        <div className="text-center text-6xl p-5">QUIZ FINISHED</div>
        <QuizEnd score={calculateScore()} />
    
      </> 
    );
  }
    else if(quizState === "timeUp")
    { 
      return (
        <>  
        <div className="text-center text-6xl p-5">Time UP</div>
        <QuizEnd score={calculateScore()} />
      </>
      )
    }
  else {
    return (
      <>
        <h1 className="text-center text-6xl p-5">TAKE THE QUIZ</h1>
        <Timer time={time} onTimeUp={() => {
          setQuizState("timeUp");
        }
         } />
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
