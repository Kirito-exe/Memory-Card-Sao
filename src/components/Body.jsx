import { useState } from "react";
import "../css/body.css";
import Grid from "./Grid.jsx";

export default function Body({ isLoading, chars }) {
  const [current, setCurrent] = useState(0);
  const [highest, setHighest] = useState(0);
  // if(current>highest){
  //   setHighest(current)
  // }
  const [key, setKey] = useState(crypto.randomUUID());
  if (isLoading) {
    return <section>Loading......</section>;
  }
  if (!isLoading) {
    return (
      <main>
        <section className="scoreBoard">
          Highest:{highest} Current:{current}
        </section>
        <Grid
          chars={chars}
          key={key}
          setKey={(value) => setKey(value)}
          setCurrent={setCurrent}
          current={current}
          highest={highest}
          setHighest={setHighest}
        />
      </main>
    );
  }
}
