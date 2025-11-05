import React, { useRef, useState, useEffect } from 'react';
import './Quiz.css';

const Quiz = ({ data, goHome }) => {
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[0]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);
  const [time, setTime] = useState(20);
  const [selectedOptions, setSelectedOptions] = useState([]);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);
  const option_array = [Option1, Option2, Option3, Option4];

  // TIMER
  useEffect(() => {
    if (time === 0) {
      next();
      return;
    }
    const timer = setTimeout(() => setTime(prev => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [time]);

  const checkAns = (optionIndex) => {
    if (lock) return;

    if (Array.isArray(question.ans)) {
      // Multi-answer selection
      let newSelection = [...selectedOptions];
      if (newSelection.includes(optionIndex)) {
        newSelection = newSelection.filter(i => i !== optionIndex);
        option_array[optionIndex - 1].current.classList.remove("selected");
      } else {
        newSelection.push(optionIndex);
        option_array[optionIndex - 1].current.classList.add("selected");
      }
      setSelectedOptions(newSelection);
    } else {
      // Single-answer
      if (question.ans === optionIndex) {
        option_array[optionIndex - 1].current.classList.add("correct");
        setScore(prev => prev + 1);
      } else {
        option_array[optionIndex - 1].current.classList.add("wrong");
        option_array[question.ans - 1].current.classList.add("correct");
      }
      setLock(true);
    }
  }

  const submitMulti = () => {
    if (!Array.isArray(question.ans) || lock) return;

    const correctAnswers = [...question.ans].sort();
    const userAnswers = [...selectedOptions].sort();

    const isCorrect = JSON.stringify(correctAnswers) === JSON.stringify(userAnswers);
    if (isCorrect) setScore(prev => prev + 1);

    // Highlight correct/wrong
    option_array.forEach((opt, i) => {
      const idx = i + 1;
      opt.current.classList.remove("selected");
      if (question.ans.includes(idx)) opt.current.classList.add("correct");
      else if (selectedOptions.includes(idx)) opt.current.classList.add("wrong");
    });

    setLock(true);
  }

  const next = () => {
    if (!lock && !Array.isArray(question.ans)) return;

    option_array.forEach(opt => {
      opt.current.classList.remove("correct", "wrong", "selected");
    });

    if (index === data.length - 1) {
      setResult(true);
      return;
    }

    setIndex(prev => prev + 1);
    setQuestion(data[index + 1]);
    setSelectedOptions([]);
    setLock(false);
    setTime(20);
  }

  const restart = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);
    setTime(20);
    setSelectedOptions([]);
  }

  return (
    <div className='container'>
      {result ? (
        <div className='result'>
          <h1>🎉 Quiz Completed!</h1>
          <h2>Score: {score}/{data.length}</h2>
          <button onClick={restart}>Restart</button>
          <button onClick={goHome}>Home</button>
        </div>
      ) : (
        <>
          <h1>Quiz App</h1>
          <div className='timer'>{time}s</div>
          <hr />
          <h2>{index + 1}. {question.question}</h2>

          <ul>
            <li ref={Option1} onClick={() => checkAns(1)}>{question.option1}</li>
            <li ref={Option2} onClick={() => checkAns(2)}>{question.option2}</li>
            <li ref={Option3} onClick={() => checkAns(3)}>{question.option3}</li>
            <li ref={Option4} onClick={() => checkAns(4)}>{question.option4}</li>
          </ul>

          {Array.isArray(question.ans) && !lock && (
            <button onClick={submitMulti}>Submit</button>
          )}

          <button disabled={!lock && !Array.isArray(question.ans)} onClick={next}>Next</button>
          <button onClick={goHome}>Home</button>

          <div className='index'>{index + 1} of {data.length} Questions</div>
        </>
      )}
    </div>
  );
}

export default Quiz;
