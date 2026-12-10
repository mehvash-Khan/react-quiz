import { useState } from "react";
import type { Question } from "../Question";
import Button from "./Button";

export default function QuestionCard(props: {
  question: Question;
  questionIndex: number;
  setQuestionIndex;
}) {
  let [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  let [score, setScore] = useState(
    Number(JSON.parse(localStorage.getItem("score"))),
  );

  const calculateScore = (answerIndex) => {
    if (answerIndex === props.question.correctIndex) {
        const newScore = score+1
      setScore(newScore);
      localStorage.setItem("score", JSON.stringify(newScore));
    }
  };

  return (
    <div className="p-4 m-5 border bg-gray-300 rounded-2xl mx-auto w-3xl">
      <h3 className="">{props.question.text}</h3>
      {props.question.options.map((answer, index) => (
        <button
          className={` rounded-3xl w-full bg-white my-2 px-4 py-2 list-none text-left ${selectedIndex == index ? "selected" : "bg-white hover:bg-gray-100"}`}
          key={answer.id}
          onClick={() => setSelectedIndex(index)}
        >
          {" "}
          {answer}
        </button>
      ))}

      <Button
        label="Previous"
        onClick={() => {
          props.setQuestionIndex(props.questionIndex - 1);
          setSelectedIndex(null);
        }}
      />

      <Button
        label="Next"
        onClick={() => {
          props.setQuestionIndex(props.questionIndex + 1);
          calculateScore(selectedIndex);
          setSelectedIndex(null);
        }}
      />
    </div>
  );
}
