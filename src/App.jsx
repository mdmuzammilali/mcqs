import React, { useState } from 'react'
import Quiz from "./Components/Quiz/Quiz";
import { dataMongo } from "./assets/data";
import { dataMUI } from "./assets/data_material";
import { dataReact } from "./assets/data_react";
import "./App.css"

const App = () => {

  const [selectedQuiz, setSelectedQuiz] = useState(null);

  const selectQuiz = (quiz) => {
    setSelectedQuiz(quiz);
  };

  const goHome = () => {
    setSelectedQuiz(null);
  }

  return (
    <>
      {!selectedQuiz ? (
        <div className="home-container">
          <h1 className="title">Select Your Quiz</h1>
          <div className="button-box">
            <button className="quiz-btn mongo" onClick={() => selectQuiz("mongo")}>MongoDB MCQ'S</button>
            <button className="quiz-btn mui" onClick={() => selectQuiz("mui")}>Material UI MCQ'S</button>
            <button className="quiz-btn react" onClick={() => selectQuiz("react")}>React MCQ'S</button>
          </div>
        </div>
      ) : (
        <Quiz 
          data={
            selectedQuiz === "mongo" ? dataMongo :
            selectedQuiz === "mui" ? dataMUI :
            dataReact
          }
          goHome={goHome}
        />
      )}
    </>
  )
}

export default App;
