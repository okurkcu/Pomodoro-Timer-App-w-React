import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("focus");
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    let timer;
    if(isRunning) {
      timer = setInterval(() => {
        setTime((prev) => {
          if(prev === 1) {
            handleTimerEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  const handleTimerEnd = () => {
    setIsRunning(false);
    if(mode === "focus"){
      setMode("break");
      setTime(5 * 60);
    } else {
      setMode("focus");
      setTime(25 * 60);
      setCycles((c) => c + 1)
    }
  }

  const formatTime = () => {
    const mins = Math.floor(time / 60).toString().padStart(2, "0");
    const secs = (time % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  }

  const handleReset = () => {
    setIsRunning(false)
    setTime(mode === "focus" ? 25 * 60 : 5 * 60);
  }

  return (
    <div style={styles.container}>
      <h1>Pomodoro Timer</h1>
      <h2>{mode === "focus" ? "Focus Time" : "Break Time"}</h2>
      <div style={styles.timer}>{formatTime()}</div>
      <div style={styles.buttons}>
        <button onClick={() => setIsRunning(!isRunning)}>{isRunning ? "Pause" : "Start"}</button>
        <button onClick={handleReset}>Reset</button>
      </div>
      <p>Pomodoros Completed: {cycles}</p>
    </div>
  )
}

const styles = {
  container: {
    fontFamily: "sans-serif",
    textAlign: "center",
    marginTop: "50px",
  },
  timer: {
    fontSize: "48px",
    margin: "20px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
}

export default App
