import { useState } from "react";
import "../css/body.css";
import Grid from "./Grid.jsx";

export default function Body({ isLoading, chars, isError }) {
  const [current, setCurrent] = useState(0);
  const [highest, setHighest] = useState(0);
  // if(current>highest){
  //   setHighest(current)
  // }
  const [key, setKey] = useState(crypto.randomUUID());
  if (isLoading && !isError) {
    return (
      <section className="loading">
        <div className="loader"></div>
      </section>
    );
  }
  if (isError) {
    return (
      <main className="error">
        <section>
          <span>An Error occured. Consider reloading the page</span>
        </section>
      </main>
    );
  }
  if (!isLoading && !isError) {
    return (
      <main>
        <section className="scoreBoard">
          <span>
            Highest:{highest} Current:{current}
          </span>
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
