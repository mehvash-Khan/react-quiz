import { useState } from "react";
import type { Question } from "../Question";
import NextButton from "./NextButton";

export default function QuestionCard(props: {
  question: Question;
  currentIndex: number;
  setCurrentIndex;
}) {
  let [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <div className="p-4 m-5 border bg-gray-300 rounded-2xl mx-auto w-3xl">
      <h3 className="">{props.question.text}</h3>
      {props.question.options.map((answer, index) => (
        <button
          className={`hover:bg-gray-100 rounded-3xl w-full bg-white my-2 px-4 py-2 list-none text-left ${selectedIndex == index && "selected"}`}
          key={answer.id}
          onClick={() => setSelectedIndex(index)}
        >
          {" "}
          {answer}
        </button>
      ))}

      <NextButton
        name="Previous"
        index={props.currentIndex}
        correctIndex={props.question.correctIndex}
        setCurrentIndex={props.setCurrentIndex}
      />
      <NextButton
        name="Next"
        index={props.currentIndex}
        correctIndex={props.question.correctIndex}
        setCurrentIndex={props.setCurrentIndex}
      />
    </div>
  );
}
