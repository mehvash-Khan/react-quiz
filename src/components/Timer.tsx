import { useEffect, useState } from "react";
import QuizEnd from "./QuizEnd";

export default function Timer(props: { time: number, setError, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState<number>(props.time);

  useEffect(() => {
    if (timeLeft === 0) return;
    const timeId = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timeId);
  }, [timeLeft]);

  if (timeLeft === 0) {
    props.setError("Time is up")
    props.onTimeUp();
    return <h1 className="text-center text-6xl p-5">Time Up</h1>;
  }
  return <div className="text-center text-6xl p-5">Timer : {timeLeft}</div>;
}
