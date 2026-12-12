import { useEffect, useState } from "react";
import QuizEnd from "./QuizEnd";

export default function Timer(props: { time: number, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState<number>(props.time);

  useEffect(() => {
    if (timeLeft === 0) {
    props.onTimeUp();
    return
    };
    const timeId = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timeId);
  }, [timeLeft]);

  
  return <div className="text-center text-6xl p-5">Timer : {timeLeft}</div>;
}
