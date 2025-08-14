import { useEffect, useState } from "react";

const START_MINUTES = "05";
const START_SECOND = "00";
const START_DURATION = 10;

export default function Countdown() {
  const [active, setActive] = useState(1);
  const [duration, setDuration] = useState(START_DURATION);
  const [currentMinutes, setMinutes] = useState<string>(START_MINUTES);
  const [currentSeconds, setSeconds] = useState<string>(START_SECOND);
  const startHandler = () => {
    setDuration(parseInt(START_SECOND, 10) + 60 * parseInt(START_MINUTES, 10));
    setActive(2);
  };
  const stopHandler = () => {
    setActive(3);
  };
  const resumeHandler = () => {
    const newDuration =
      parseInt(String(currentMinutes), 10) * 60 +
      parseInt(String(currentSeconds), 10);
    setDuration(newDuration);
    setActive(2);
  };
  const resetHandler = () => {
    setMinutes(START_MINUTES);
    setSeconds(START_SECOND);
    setDuration(START_DURATION);
    setActive(1);
  };

  useEffect(() => {
    if (active === 2) {
      let timer = duration;
      let minutes, seconds;
      const interval = setInterval(() => {
        if (--timer <= 0) {
          resetHandler();
        } else {
          minutes = parseInt(String(timer / 60), 10);
          seconds = parseInt(String(timer % 60), 10);
          minutes = minutes < 10 ? "0" + minutes : String(minutes);
          seconds = seconds < 10 ? "0" + seconds : String(seconds);
          setMinutes(minutes);
          setSeconds(seconds);
        }
      }, 1000);
      return () => clearTimeout(interval);
    }
  }, [active, duration]);
  return (
    <>
      <div className="text-8xl">
        {currentMinutes}
        <span className="mx-3">:</span>
        {currentSeconds}
      </div>
      <div className="space-x-2">
        {active === 1 && <button onClick={startHandler}>START</button>}
        {active === 2 && <button onClick={stopHandler}>STOP</button>}
        {active === 3 && <button onClick={resumeHandler}>RESUME</button>}
        <button onClick={resetHandler}>RESET</button>
      </div>
    </>
  );
}
