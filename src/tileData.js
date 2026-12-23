
export const tileItems = {
    'shop' : {title: 'Shop Tile', description: 'Buy items using coins', amount: 1, color: '#FFF9EE'},
    'normal' : {title: 'Normal Tile', description: 'Nothing', amount: 4, color: '#B3B3B3'},
    'chest' : {title: 'Treasure Chest', description: 'Receives coins or a GOOD item (Only unlocked once)', amount: 4, color: '#FFF2CD'},
    'mystery' : {title: 'Mystery Block', description: 'Test your luck and either get a good item, curse, event, battle', amount: 4, color: '#D9D1E9'},
    'game' : {title: 'Game Jam', description: 'Play a minigame/party game and win points', amount: 8, color: '#D9EAD3'},
    'battle' : {title: 'Battle Tile', description: 'Battle a creature to the best of your ability', amount: 4, color: '#E7A397'}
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
    'juice' : {name: 'Apple Juice', stat: 'xp', effects: 10, chest: true, shop: true,  cost: 10, description: 'A yummy drink of apple juice keeps the XP up'},
    'boots' : {name: 'Boots', stat: 'moves', effects: 3, chest: true, shop: true,  cost: 15, description: 'Wow fancy boots! I wonder what they do'},
  }