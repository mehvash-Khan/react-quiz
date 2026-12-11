import { useEffect, useState } from "react";
import QuizEnd from "./QuizEnd";

export default function Timer(props: { time: number; onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState<number>(props.time);

  useEffect(() => {
    if (timeLeft === 0) return;
    const timeId = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timeId);
  }, [timeLeft]);

  if (timeLeft === 0) {
    props.onTimeUp();
    return <h1>Time Up</h1>;
  }
  return <>Timer : {timeLeft}</>;
}
