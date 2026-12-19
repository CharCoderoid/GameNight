import { useState } from "react";
function WheelShape({ items = [], start, onceSpun }) {
  const colors = [
    "#ef4444",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
  ];

  const segmentAngle = items.length > 0 ? 360 / items.length : 0;
  const center = 200;
  const radius = 170;
  const fontSize = items.length <= 6 ? 14 : items.length <= 10 ? 12 : 10;
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);

  const toggleSpin = () => {
    if (isSpinning || (start && hasSpun)) return;
    setIsSpinning(true);
    setHasSpun(true); 

    const randomExtra = Math.floor(Math.random() * 360);
    const newRotation = rotation + 1800 + randomExtra;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const pointAngle = (360 - (newRotation % 360) + 90) % 360;
      const sliceAngle = 360 / items.length; 
      const winningIndex = Math.floor(pointAngle/sliceAngle); 
      if (start && onceSpun) onceSpun(items[winningIndex]);  
    }, 4000);
  };

  return (
    <div className="wheel-container">
      <div className="pointer"></div>
      <svg
        className="wheel"
        viewBox="0 0 400 400"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: `transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)`,
        }}
      >
        <circle cx="200" cy="200" r="180" fill="#ffffff" />

        {items.map((item, i) => {
          const startAngle = (i * segmentAngle * Math.PI) / 180;
          const endAngle = ((i + 1) * segmentAngle * Math.PI) / 180;

          const x1 = center + radius * Math.sin(startAngle);
          const y1 = center - radius * Math.cos(startAngle);
          const x2 = center + radius * Math.sin(endAngle);
          const y2 = center - radius * Math.cos(endAngle);
          const largeArc = segmentAngle > 180 ? 1 : 0;

          const midAngleDeg = i * segmentAngle + segmentAngle / 2;
          const midAngleRad = (midAngleDeg * Math.PI) / 180;
          const textRadius = radius * 0.65;
          const textX = center + textRadius * Math.sin(midAngleRad);
          const textY = center - textRadius * Math.cos(midAngleRad);

          return (
            <g key={i}>
              <path
                d={`M${center},${center} L${x1},${y1} A${radius},${radius} 0 ${largeArc},1 ${x2},${y2} Z`}
                fill={colors[i % colors.length]}
              />
              <text
                x={textX}
                y={textY}
                fill="#fff"
                fontSize={fontSize}
                fontWeight="600"
                textAnchor="middle"
                transform={`rotate(${midAngleDeg - 90}, ${textX}, ${textY})`}
              >
                {item}
              </text>
            </g>
          );
        })}
      </svg>

      <button
        className="spinBtn"
        onClick={toggleSpin}
        disabled={isSpinning}
        style={{
          cursor: isSpinning ? "not-allowed" : "pointer",
        }}
      >
        {isSpinning ? "." : "Spin"}
      </button>
    </div>
  );
}

function Wheel({players, starting, finishedSpun}) {

    const playerNames = players.length > 0 ? players.map((p) => 
        `${p.name}`) : ["Bob", "Alice", "Marley"]; 
    
  const itemList = [
    { id: 1, name: "Players", items: playerNames},
    {
      id: 2,
      name: "Location",
      items: ["Castle", "School", "House", "Restaurant", "City", "Camp"],
    },
  ];
  const [selectedItem, setSelectedItem] = useState(itemList[0].id);

  const activeItem = starting ? itemList[0].items : itemList.find((i) => i.id == selectedItem)?.items;

  return (
    <div className="wheel-page">
      <h1>Wheel</h1>
      <h2>{starting ? 'Spin to see who is going first' : ''} </h2>
      <select
        value={selectedItem}
        onChange={(e) => setSelectedItem(e.target.value)} className="selection"
        disabled={starting}
      >
        <h2>{}</h2>
        <option value="" disabled> --- Select an item --- </option>
        {itemList.map((i) => (
            <option key={i.id} value={i.id}> {i.name} </option>
        ))}
      </select>
      {activeItem ? (<WheelShape items={activeItem} start={starting} onceSpun={finishedSpun}/>) : (<p> Select an item category </p>) }
  
    </div>
  );
}

export default Wheel;
