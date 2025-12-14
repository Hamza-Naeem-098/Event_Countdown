import React, { useEffect, useState } from "react";
import "./Event_Countdown.css";

const Event_Countdown = () => {
  const [secondsLeft, setSecondsLeft] = useState(60); 
  const [running, setRunning] = useState(false);      

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running, secondsLeft]);


  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft / 3600) % 24);
  const minutes = Math.floor((secondsLeft / 60) % 60);
  const seconds = secondsLeft % 60;

  // Restart function
  const restart = () => {
    setSecondsLeft(60); 
    setRunning(true);   
  };

  return (
    <div className="page">
      <h1>Event Countdown</h1>

      <div className="main">
        <div className="box_1"><h1>{days}</h1><p>Days</p></div>
        <div className="box_2"><h1>{hours}</h1><p>Hours</p></div>
        <div className="box_3"><h1>{minutes}</h1><p>Minutes</p></div>
        <div className="box_4"><h1>{seconds}</h1><p>Seconds</p></div>
      </div>

      <div className="buttons">
        <button onClick={() => setRunning(true)}>Start</button>
        <button onClick={() => setRunning(false)}>Stop</button>
        <button onClick={restart}>Restart</button>
      </div>
    </div>
  );
};

export default Event_Countdown;





