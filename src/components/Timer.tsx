import { useEffect, useState } from "react";

export default function Timer(props: { time: number }) {
  const [timeLeft, setTimeLeft] = useState<number>(props.time);

  useEffect(() => {
    if (timeLeft === 0) return;

    let timeId = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);
  }, [timeLeft]);

  return <>Timer : {props.time}</>;
}
