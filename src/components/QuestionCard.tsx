import type { Question } from "../Question";

export default function QuestionCard(props: { question: Question }) {
  function handleAnswer(index) {
    if (index === props.question.correctIndex) console.log("correct answer");
  }

  return (
    <div className="p-4 m-5 border bg-gray-300 rounded-2xl items-center justify-center w-3xl">
      <h3 className="">{props.question.text}</h3>

      {props.question.options.map((answer, index) => (
        <button
          className="hover:bg-gray-100 rounded-3xl w-full bg-white my-2 px-4 py-2 list-none text-left"
          key={answer.id}
          onClick={() => handleAnswer(index)}
        >
          {" "}
          {answer}
        </button>
      ))}
    </div>
  );
}
