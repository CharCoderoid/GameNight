import ButtonsPzl from "./components/puzzles/buttons"
import LockPzl from "./components/puzzles/lock";
import BasketPzl from "./components/puzzles/basket";
import TriviaPzl from "./components/puzzles/trivia";
export const tileItems = {
    'shop' : {title: 'Shop Tile', description: 'Buy items using coins', amount: 1, color: '#FFF9EE'},
    'normal' : {title: 'Normal Tile', description: 'Nothing', amount: 4, color: '#B3B3B3'},
    'chest' : {title: 'Treasure Chest', description: 'Receives coins or a GOOD item (Only unlocked once)', amount: 4, color: '#FFF2CD'},
    'mystery' : {title: 'Mystery Block', description: 'Test your luck and either get a good item, curse, event, battle', amount: 4, color: '#D9D1E9'},
    'game' : {title: 'Game Jam', description: 'Play a minigame/party game and win points', amount: 8, color: '#D9EAD3'},
    'battle' : {title: 'Battle Tile', description: 'Battle a creature to the best of your ability', amount: 2, color: '#E7A397'},
    'puzzle' : {title: 'Puzzle Tile', description: 'Complete a puzzle  or sacrifice hp to move on! Get your thinking cap on!', amount: 2, color: '#A3B7CD'}
  }

  export function generateBoard(tiles=tileItems, rows, col){
      
      const expand = Object.entries(tiles).flatMap(([key, t]) => {
        const count = key === 'shop' ? t.amount - 1 : t.amount; 

        return Array.from({ length: count }, () => ({ type: key, ... t, revealed: key === 'shop',
        })); 
    });
    
    for (let i = expand.length - 1; i > 0; i-- ){
        const j = Math.floor(Math.random() * (i + 1));
        [expand[i], expand[j]] = [expand[j], expand[i]]; 
    }

    const startRow = Math.floor(rows / 2);
    const startCol = Math.floor(col / 2);
    const safeIndex = startRow * col + startCol; 
    const safeTile = {type: 'shop', ...tiles['shop'], revealed: true};
    expand.splice(safeIndex, 0, safeTile );
    const tileGrid = Array.from( { length: rows }, (_, r) => expand.slice(r*col, r*col + col)); 
    return tileGrid; 
  }

  export const items = {
    'pouch' : {name: 'Coin Pouch', stat: 'coins', effects: 10, chest: true, shop: false, description: 'You found an unclaimed pouch'},
    'trophy' : {name: 'Participation Trophy', stat: 'points', effects: 10, chest: true, shop: false,  description: 'Thank you for simply being here'},
    'muffin' : {name: 'Muffin', stat: 'hp', effects: 5, chest: true, shop: true,  cost: 5, description: 'The muffin man has paid a visit! Come get your muffins'},
    'boots' : {name: 'Boots', stat: 'moves', effects: 3, chest: true, shop: true,  cost: 15, description: 'Wow fancy boots! They bring out the moves'},
    'juice' : {name: 'Apple Juice', stat: 'hp', effects: 10, chest: false, shop: true,  cost: 10, description: 'A yummy drink of apple juice keeps the hp up'},
    'star' : {name: 'Star Shine', stat: 'points', effects: 50, chest: false, shop: true, cost: 500, description: 'A magical star flies to you and loves your company'},
    'car' : {name: 'Car', stat: 'moves', effects: 10, chest: false, shop: true, cost: 50, description: 'Vroom vroom! The car allows you to move more around the board'},
    'sword' : {name: 'Sword', stat: 'hp', effects: 15, chest: false, shop: true, cost: 15, description: 'Directly attack a player to make them lose hp'},
    'shield' : {name: 'Shield', stat: 'hp', effects: 0, chest: false, shop: true, cost: 5, description: 'Block an attack to keep your hp safe! Better safe than sorry'},
  }

  export const puzzles = {
    'buttons' : {name: 'Press The Button', description: 'Three buttons, one answer. Press the correct button based on the notes given or face the consequence', component: ButtonsPzl},
    'lock' : {name: 'Locked Out', description: 'It is like wordle but with numbers. Guess the 5 number combo', component: LockPzl},
    'basket' : {name: 'The Special Basket', description: 'You have 10 attempts to see what goes in or out the basket and figure out the rule', component: BasketPzl},
    'trivia' : {name: 'The Trivia Spectacular', description: 'Solve 5 trivia questions to pass', component: TriviaPzl}
  }

  export const fightTypes = {
    'math': {name: 'Math Battle', description: 'Solve these math equations to make these bosses lose hp. But if you get it wrong, you will lose the difference between the answer and your answer.'},
    'category': {name: 'Category Concentration', description: 'Name as much stuff in the given category that has not been said by you or the boss in the given time.'},
    'intuition': {name: 'Intuition Fruition', description: 'Pick between two choices to see if your intuition is correct to help defeat the boss'},
  }

  export const battleBoss = {
    'evelrenna' : {boss: 'Evelrenna', fightTypes: 'math' },
    'wither' : {boss: 'Wither', fightTypes: 'intuition' },
    'herobrine' : {boss: 'Herobrine', fightTypes: 'category' },
    'buffalo' : {boss: 'Buffalo', fightTypes: 'category' },
  }