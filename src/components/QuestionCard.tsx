import { useState } from "react";
import type { questions } from "../Question";
import type { Question } from "../Question";

import Button from "./Button";

export default function QuestionCard({
  question,
  currentQuestionId,
  setCurrentQuestionId,
  correctAnswers,
  setCorrectAnswers,
}) {
  let [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  return (
    <div className="p-4 m-5 border bg-gray-300 rounded-2xl mx-auto w-3xl">
      <h3 className="">{question.text}</h3>
      {question.options.map((answer, index) => (
        <button
          className={` rounded-3xl w-full bg-white my-2 px-4 py-2 list-none text-left ${index == selectedAnswer ? "selected" : "bg-white hover:bg-gray-100"}`}
          key={answer.id}
          onClick={() => setSelectedAnswer(index)}
        >
          {" "}
          {answer}
        </button>
      ))}

      <Button
        label="Previous"
        onClick={() => {
          
         correctAnswers = {...correctAnswers, [currentQuestionId]: selectedAnswer }
         setCorrectAnswers(correctAnswers);
         setSelectedAnswer(correctAnswers[currentQuestionId])
          
          setCurrentQuestionId(currentQuestionId - 1);
            
         

          
     
          console.log(correctAnswers)
         
          console.log(currentQuestionId)
          
          
          
        }}
      />

      <Button
        label="Next"
        onClick={() => {
          console.log(currentQuestionId)
          if(!correctAnswers[currentQuestionId]){
            setSelectedAnswer(null)
          }
          
          correctAnswers = {...correctAnswers, [currentQuestionId]: selectedAnswer }
          setCorrectAnswers(correctAnswers);
          console.log(correctAnswers)
         
          setSelectedAnswer(correctAnswers[currentQuestionId])
           
           setCurrentQuestionId(currentQuestionId +1);
        }}
      />
    </div>
  );
}
