import { useState } from "react";

const qSet = [
  { question: "What is 2 + 2", options: ["2", "4", "22"], ans: "4" },
  {
    question: "What year did Minecraft release",
    options: ["2009", "2011", "2000"],
    ans: "2009",
  },
  {
    question: "Where was the first YouTube video filmed",
    options: ["Hollywood Blvd", "Google's headquarter", "San Diego Zoo"],
    ans: "San Diego Zoo",
  },
  {
    question: "How old was Lindsay Lohan during the filming of Mean Girls",
    options: ["17", "16", "18"],
    ans: "17",
  },
  {
    question: "When did Taylor Swift release her first album",
    options: ["March 26, 2006", "October 21, 2006", "October 24, 2006"],
    ans: "October 24, 2006",
  },
  {
    question: "What national day is celebrated on December 28th",
    options: [
      "National pigeon day",
      "Pledge of allegiance day",
      "National Pepper Pot Day",
    ],
    ans: "Pledge of allegiance day",
  },
  {
    question: "Who was the first female ice skater to do a backflip",
    options: ["Alyssa Liu", "Sunya Bonaly", "Alina Zagitova"],
    ans: "Sunya Bonaly",
  },
  {
    question: "Which shakespeare play is the lion king based on",
    options: ["Othello", "Romeo And Juliet", "Hamlet"],
    ans: "Hamlet",
  },
  {
    question: "When was the book The Great Gatsby published",
    options: ["1925", "1945", "1960"],
    ans: "1925",
  },
  {
    question: "Who originally sang the song 'Since You've Been Gone'",
    options: ["Katy Perry", "PINK", "Kelly Clarkson"],
    ans: "Kelly Clarkson",
  },
];

function getRandomQuestions(bank, count) {
  const shuffled = [...bank];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

function TriviaPzl({ onWin, onLose, hostView }) {
  const [questions] = useState(() => getRandomQuestions(qSet, 5));
  const [currInd, setCurrInd] = useState(0);
  const activeQuestion = questions[currInd];

  function handleAnswer(selected) {
    if (selected !== activeQuestion.ans) {
      onLose(`Incorrect. The answer was ${activeQuestion.ans}.`);
    } else if (currInd + 1 === questions.length) {
      onWin("You answered all five questions correctly!");
    } else {
      setCurrInd((prev) => prev + 1);
    }
  }

  return (
    <>
      <div className="questions">
        <h3>Question {currInd + 1} of {questions.length}</h3>
        <p>{activeQuestion.question}</p>
      </div>
        <p>{hostView ? `Answer: ${activeQuestion.ans}` : ''}</p>
      <div className="btn-container">
        {activeQuestion.options.map((choice) => (
          <button
            key={choice}
            className="puzzleBtn"
            onClick={() => handleAnswer(choice)}
          >
            {choice}
          </button>
        ))}
      </div>
    </>
  );
}

export default TriviaPzl;
