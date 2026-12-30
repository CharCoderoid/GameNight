import { useState } from "react";

const qSet = [
  {question: "What is 2 + 2", options: ["2", "4", "22"], ans: "4" },
  {question: "What year did Minecraft release", options: ["2009", "2011", "2000"], ans: "2009" },
  {question: "Where was the first YouTube video filmed", options: ["Hollywood Blvd", "Google's headquarter", "San Diego Zoo"], ans: "San Diego Zoo" },
  {question: "How old was Lindsay Lohan during the filming of Mean Girls", options: ["17", "16", "18"], ans: "17" },
  {question: "When did Taylor Swift release her first album", options: ["March 26, 2006", "October 21, 2006", "October 24, 2006"], ans: "October 24, 2006" },
  {question: "What national day is celebrated on December 28th", options: ["National pigeon day", "Pledge of allegiance day", "National Pepper Pot Day"], ans: "Pledge of allegiance day" },
  {question: "Who was the first female ice skater to do a backflip", options: ["Alyssa Liu", "Sunya Bonaly", "Alina Zagitova"], ans: "Sunya Bonaly"},
  {question: "Which shakespeare play is the lion king based on", options: ["Othello", "Romeo And Juliet", "Hamlet"], ans: "Hamlet"},
  {question: "When was the book The Great Gatsby published", options: ["1925", "1945", "1960"], ans: "1925"},
  {question: "Who originally sang the song 'Since You've Been Gone'", options: ["Katy Perry", "PINK", "Kelly Clarkson"], ans: "Kelly Clarkson"},
]

function TriviaPzl({ onClose }) {
    function getRandomQ(bank, count){
        const shuffled = [...bank]; 
        for (let i = shuffled.length - 1; i > 0; i--){
            const j = Math.floor(Math.random()* (i+1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        
        return shuffled.slice(0, count);
    }
    const [screen, setScreen] = useState("instruct");
    const [q, setq] = useState(() => getRandomQ(qSet, 5));
    const [currInd, setCurrInd] = useState(0); 
    const activeQ = q[currInd]

    function handleAnswer(selected) {
        if (selected !== activeQ.ans) setScreen('loss'); 
        else if (selected === activeQ.ans && currInd + 1 === q.length) setScreen('won');
        else setCurrInd((prev) => prev + 1); 
    }
  return (
    <div className="screen">
      <h2>The Trivia Spectacular</h2>
      {screen === "instruct" && (
        <div className="keynote">
          <h3>How smart are you</h3>
          <p>
            {" "}
            It seems you have been challenged by the wizard to test your intelligence. See if you can pass these 5 trivia questions in order to get a prize but answer one question wrong and you fail. GOOD LUCK  
          </p>
          <button className="nextBtn" onClick={() => setScreen("pzl")}>
            {" "}
            ... Got it...{" "}
          </button>
        </div>
      )}

      {screen === "reminder" && (
        <div className="keynote">
          <h3>Reminder</h3>
          <ol>
            <li>
              {" "}
             Answer 5 trivia questions correctly{" "}
            </li>
            <li>
              {" "}
             One question wrong = fail {" "}
            </li>
          </ol>

          <button className="nextBtn" onClick={() => setScreen("pzl")}>
            Okay
          </button>
        </div>
      )}
      {screen === "pzl" && (
        <>
          <button
            className="smallBtn"
            onClick={() => setScreen("reminder")}
            title="Press me if you need a reminder"
          >
            ?
          </button>

          <div className="questions">
          <h3>Question {currInd + 1} of 5</h3>
          <p>{activeQ.question}</p>
          </div>
          <div className="btn-container">
            {activeQ.options.map((choice, index) => (
                <button key={index} className="puzzleBtn" onClick={() => handleAnswer(choice)}>{choice}</button>
            ))}
          </div>
          

        </>
      )}
      {screen === "won" && (
        <div className="keynote">
          <h3>Correct!</h3>
          <p>
            You successfully answered all questions correctly! As a reward you will get 5 points for being so smart{" "}
          </p>
          <button
            className="nextBtn"
            onClick={() => onClose({ stat: "points", effects: 5 })}
          >
            Yippee
          </button>
        </div>
      )}
      {screen === "loss" && (
        <div className="keynote">
          <h3>Uh oh...</h3>
          <h4>The answer: {activeQ.ans} </h4>
          <p>
            ..You got one question wrong. It made the wizard mad so he attacked you and you lost 10 hp.. I guess the wizard favors smart people {" "}
          </p>
          <button
            className="nextBtn"
            onClick={() => onClose({ stat: "hp", effects: -10 })}
          >
            Uh oh, got attacked (-10 hp)
          </button>
        </div>
      )}
    </div>
  );
}

export default TriviaPzl;
