import { useState } from "react";
import { questions } from "../Question";
import Button from "./Button";

export default function QuestionCard({
  question,
  currentQuestionId,
  setCurrentQuestionId,
  correctAnswers,
  setCorrectAnswers,
}) {
  let [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  console.log(currentQuestionId)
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
        disabled={currentQuestionId === 1}
       
        label="Previous"
        onClick={() => {
          
          let updated = {...correctAnswers, [currentQuestionId]: selectedAnswer }
          setCorrectAnswers(updated);

          let currentId = currentQuestionId - 1
          setSelectedAnswer(correctAnswers[currentId]??null)

          setCurrentQuestionId(currentId)
          
        }}
      />

      <Button
        disabled={false}
        label={questions[currentQuestionId] ? "Next" : "Finish"}
        onClick={() => {
          
          let updated  = {...correctAnswers, [currentQuestionId]: selectedAnswer }
          setCorrectAnswers(updated);

          let currentId = currentQuestionId + 1
          setSelectedAnswer(correctAnswers[currentId]??null)

          setCurrentQuestionId(currentId)
           
        }}
      />
    </div>
  );
}
