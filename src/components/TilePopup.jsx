import { useState } from "react";

function PopupPage({ tile, onClose }) {
  return (
    <div className="popup-container">
      <div
        className="popup-window"
        style={{
          backgroundColor: tile.color,
        }}
      >
        <div className="popup-header">
          <button onClick={onClose} className="closeBtn">
            x
          </button>
          <h2>{tile.title}</h2>
        </div>
        <p>{tile.description}</p>
      </div>
    </div>
  );
}
export default PopupPage;
