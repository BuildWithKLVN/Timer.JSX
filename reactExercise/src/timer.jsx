import './index.css';
import { useState } from 'react';
import Timer3D from './Timer3d';

let interval = undefined;

export default function Timer() {

    const [time, setTime] = useState(0); //stores and changes elapsed time
    const [isRunning, setIsRunning] = useState(false);
    //stores the stopwatch running state
    //false is saying that at initial,the stopwatch aint running.

    function handleStart() {

        if (!isRunning) //checks whether the stopwatch is running or not 
        {

            setIsRunning(true);

            interval = 
            setInterval(() => {
                setTime(previousTime => previousTime + 1);
            }
            , 1000);

        } else {

            clearInterval(interval); //stops the repeated execution.
            setIsRunning(false);

        }

    }

    function handleReset() {

        clearInterval(interval);
        setIsRunning(false);
        setTime(0);

    }

    //math.floor is a js function that rounds decimal number to the nearest whole number.
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    const displayTime = [hours, minutes, seconds]
        .map(number => String(number).padStart(2, '0'))
        .join(':');

    const currentDate = new Date().toLocaleDateString('en-GB', { //converts date into readable date format
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (

        <div className="timer-card">

            <div className="timer-header">
                <span className="timer-label">PRECISION TIMEKEEPER</span>
                <span className="status">
                    <span className={isRunning ? 'status-dot active' : 'status-dot'}></span>
                    {isRunning ? 'RUNNING' : 'STOPPED'}
                </span>
            </div>
            <Timer3D time={time} isRunning={isRunning} />
            <div className="timer-display">
                <h1>{displayTime}</h1>
                <p>HOURS <span>:</span> MINUTES <span>:</span> SECONDS</p>
            </div>

            <div className="date-section">
                <span className="date-label">TODAY'S DATE</span>
                <p>{currentDate}</p>
            </div>

            <div className="timer-buttons">

                <button className="start-btn" onClick={handleStart}>
                    {isRunning ? 'Pause Timer' : 'Start Timer'}
                </button>

                <button className="reset-btn" onClick={handleReset}>
                    Reset
                </button>

            </div>

            <div className="timer-footer">
                CHRONOS <span>•</span> DIGITAL STOPWATCH
            </div>

        </div>

    );

}

