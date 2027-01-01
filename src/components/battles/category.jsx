import { useState, useEffect } from "react";
import { fightTypes } from "../../tileData";

const categories = [
  {
    name: "musicals",
    valid: [
      "Hamilton",
      "Wicked",
      "Six",
      "Annie",
      "Frozen",
      "Dear Evan Hansen",
      "Mamma Mia",
      "Mean Girls",
      "Frozen",
      "The Wizard of Oz",
      "Sound of Music",
      "Phantom of The Opera",
      "Les Miserables",
    ],
  },
  {
    name: "animals",
    valid: [
      "Bunny",
      "Panda",
      "Dog",
      "Cat",
      "Ocelots",
      "Lion",
      "Horse",
      "Rat",
      "Bear",
      "Duck",
      "Moose",
      "Bird",
    ],
  },
  {
    name: "apps",
    valid: [
      "Instagram",
      "YouTube",
      "Discord",
      "X",
      "TikTok",
      "Google Drive",
      "Safari",
      "Mail",
      "Gmail",
      "BeReal",
      "Photos",
      "Camera",
      "Notes",
      "Roblox",
      "Minecraft",
      "App Store",
      "Canva",
      "Settings",
      "Calendar",
      "Venmo",
    ],
  },
  {
    name: "2026 movies",
    valid: [
      "Hoppers",
      "Obsession",
      "Wildwood",
      "Project Hail Mary",
      "The Super Mario Galaxy Movie",
      "Doomsday",
      "Spiderman: Brand New Day",
      "Dune",
      "Hunger Games: Sunrise on the Reaping",
      "Jumanji: Open World",
      "The Odyssey",
      "Clayface",
    ],
  },
  {
    name: "Minecraft Mobs",
    valid: [
      "Sheep",
      "Cow",
      "Wolf",
      "Cat",
      "Llama",
      "Creeper",
      "Spider",
      "Skeleton",
      "Villager",
      "Zombie",
      "Ghast",
      "Enderman",
      "Slime",
      "Bee",
      "Chicken",
      "Zombie Pigmen",
      "Panda",
      "Rabbits",
      "Guardian",
    ],
  },
  {
    name: "AP Classes",
    valid: [
      "AP Drawing",
      "AP Calculus AB",
      "AP Computer Science A",
      "AP Computer Science P",
      "AP Calculus BC",
      "AP Statistics",
      "AP European History",
      "AP Macroeconomics",
      "AP English Literature",
      "AP Chemistry",
      "AP Biology",
      "AP Physics",
      "AP Environmental Science",
      "AP Music Theory",
      "AP Seminar",
      "AP Research",
      "AP English Language",
    ],
  },
  {
    name: "Disney Child Stars",
    valid: [
      "Britney Spears",
      "Hilary Duff",
      "Raven-Symone",
      "Selena Gomez",
      "Demi Lovato",
      "Zac Efron",
      "Zendaya",
      "Vanessa Hudgens",
      "Sabrina Carpenter",
      "Olivia Rodrigo",
      "Miley Cyrus",
    ],
  },
  {
    name: "2000s childhood shows",
    valid: [
      "Phineas And Ferb",
      "Spongebob",
      "My Little Pony",
      "The Backyardigans",
      "Wonder Pets",
      "Seasame Street",
      "Tom & Jerry",
      "Total Drama",
      "Dora The Explorer",
      "Hannah Montana",
      "Lizzie McGuire",
      "Thats So Raven",
      " The Suite Life of Zack & Cody",
    ],
  },
];

function pickCategory() {
    const catList =Object.values(categories)
  const randInd = Math.floor(Math.random() * catList.length);
  return catList[randInd];
}

function CategoryBattle({ boss, config, onHit, damage }) {
  const [category, setCat] = useState(() => pickCategory());
  const [used, setUsed] = useState([]);
  const [guess, setGuess] = useState("");
  const [time, setTime] = useState(() => (typeof config === "number" ? config : 60));
  const [feedback, setFeedback] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (guess.trim() === "") return;
    const clean = guess.trim().toLowerCase();
    if (used.includes(clean)) {
      setFeedback(`Already named! -${boss.damage} hp`);
      damage(boss.damage);
    } else {
      const isValid = category.valid.some(
        (item) => item.trim().toLowerCase() === clean,
      );
      if (isValid) {
        setUsed((prev) => [...prev, clean]);
        onHit(boss.hit);
        setFeedback(`Nice shot! ${boss.name} took ${boss.hit} damage`);
      } else {
        damage(boss.damage);
        setFeedback(`Invalid word... -${boss.damage} hp`);
      }
    }
    setGuess("");
  }

  useEffect(() => {
    const timerId = setInterval(() => {setTime((prev) => (prev <= 1 ? 0 : prev -1))}, 1000);
    return () => clearInterval(timerId); 
  }, []);

  useEffect(() => {
    if (time === 0) {
        damage(boss.damage)
    }
  })

  const mins = Math.floor(time / 60);
  const secs = String(time % 60).padStart(2, '0');

  return (
    <>
      <p>The Category: {category.name}</p>
      <p> Time Left: {mins} : {secs} </p>
      <p>{feedback}</p>
      <form onSubmit={handleSubmit} className="inputType">
        <input
          type="text"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          autoFocus
          placeholder="answer..."
        />
        <button type="submit" className="nextBtn">
          {" "}
          Hit{" "}
        </button>
      </form>
      <p>Items Count: {used.length} </p>
    </>
  );
}

export default CategoryBattle;
