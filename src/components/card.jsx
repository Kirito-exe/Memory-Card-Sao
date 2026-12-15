import { useState } from "react";

export default function Card({ link, name, setParentKey }) {
  const [clickStatus, setClickStatus] = useState(false);
  function onCardClick() {
    if (clickStatus === false) {
      setClickStatus(true);
    } else {
      setParentKey(crypto.randomUUID());
    }
  }
  return (
    <div className="card-container">
      <div className="card" onClick={onCardClick}>
        <img src={link} alt={name} />
        <div>
          <h2>{name}</h2>
        </div>
      </div>
    </div>
  );
}
