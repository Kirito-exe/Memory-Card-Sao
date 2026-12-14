import "./css/App.css";
import saoLogo from "./assests/sao-logo.svg";
import Body from "./components/Body";
import { useEffect, useState } from "react";
import { characters } from "./components/charData";
import fetchGif from "./components/fetchData";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [chars] = useState({ ...characters });
  const [isError, setIsError] = useState(false);
  useEffect(() => {
    Promise.all(Object.values(chars).map((child) => fetchGif(child.id)))
      .then((values) => {
        setIsLoading(false);
        let count = -1;
        for (let i of Object.keys(chars)) {
          chars[i]["link"] = values[++count];
        }
      })
      .catch((reject) => {
        console.log(reject);
        setIsError(true);
      });
  }, [chars]);

  return (
    <>
      <header>
        <h1>
          <img src={saoLogo} alt="sword art online logo" />
        </h1>
        <h2>Memory Game</h2>
      </header>
      <Body isLoading={isLoading} chars={chars} isError={isError} />
      <footer>
        <small>
          Made by Kirito(github:{" "}
          <a href="https://github.com/Kirito-exe">Kirito-exe</a>)
        </small>
      </footer>
    </>
  );
}

export default App;
