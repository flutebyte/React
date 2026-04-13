import React, { useEffect, useState } from "react";

const App2 = () => {
  const [currentTime, setTime] = useState(new Date());

  const [timer, setTimer] = useState({
    hh: "",
    mm: "",
    ss: ""
  });

  const [countdown, setCountdown] = useState(0);

  const handleChange = (e) => {
    setTimer({
      ...timer,
      [e.target.name]: e.target.value
    });
  };

  const handleTimer = () => {
    const total_sec =
      Number(timer.hh) * 3600 +
      Number(timer.mm) * 60 +
      Number(timer.ss);

    setCountdown(total_sec);
  };

  useEffect(() => {
    if (countdown <= 0) return;

    const id = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [countdown]);

  // clock logic
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  const stopwatchref = useRef(0);
  const stopwatchIntervalRef = useRef(null);
  function handleStart() {
    stopwatchref.current = new Date().getTime() - stopwatch;
    stopwatchIntervalRef.current = setInterval(() => {
      setStopwatch(new Date().getTime() - stopwatchref.current);
    }, 10);
  }
  
  const hours = Math.floor(countdown / 3600);
  const minutes = Math.floor((countdown % 3600) / 60);
  const seconds = countdown % 60;

  return (

    <>
      <div>
        <h1>Clock</h1>
        {currentTime.toLocaleTimeString()}<br />
        <h2>Set timer</h2><br />
        <input type="number" placeholder='hh' name='hh' onChange={handleChange} value={timer.hh} />
        <input type="number" placeholder='mm' name='mm' onChange={handleChange} value={timer.mm} />
        <input type="number" placeholder='ss' name='ss' onChange={handleChange} value={timer.ss} />
        <button onClick={handleTimer}>istarttt</button>
        <h3>Remaining: {hours}:{minutes}:{seconds}</h3>

        <span className="Stopwatch">{formatTime(stopwatch)}</span>
        <button onClick={handleStart}>Start</button>
      </div>
    </>
  )
}


export default App2
