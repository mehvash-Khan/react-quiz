import QuestionCard from "./components/QuestionCard";
import { questions } from "./Question";

function App() {
  let currentIndex = 0;
  return (
    <>
      <h1 className="text-center text-6xl p-5">TAKE THE QUIZ</h1>
      <QuestionCard question={questions[currentIndex]} />
    </>
  );
}

export default App;
