import { useState } from "react";
import QuestionCard from "./components/QuestionCard";
import { questions } from "./Question";

localStorage.setItem("score", JSON.stringify(0));

function App() {
  let [currentIndex, setCurrentIndex] = useState(0);
  return (
    <>
      <h1 className="text-center text-6xl p-5">TAKE THE QUIZ</h1>
      <QuestionCard
        question={questions[currentIndex]}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
}

export default App;
