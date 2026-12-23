function PopupPage({tile, onClose}) {
    return (
        <div className="popup-container">
            <div className="popup-window">
                <div className="popup-header">
                    <button onClick={onClose} className="actionBtn">x</button>
                    <h2>{tile.title}</h2>
                </div>
                <p>{tile.description}</p>
            </div>
        </div>
    )
}
export default PopupPage;
