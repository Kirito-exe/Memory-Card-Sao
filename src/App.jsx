/* eslint-disable react-hooks/set-state-in-effect*/
/* 
I have to do this as my usestate depends on what value it fetches from characters
and the useeffect decides if the application is still loading or not
*/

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
    if (chars.Kirito.link === null) {
      Promise.all(Object.values(chars).map((child) => fetchGif(child.id)))
        .then((values) => {
          setIsLoading(false);
          let count = -1;
          for (let i of Object.keys(chars)) {
            chars[i]["link"] = values[++count];
          }
          const charstring = JSON.stringify(chars);
          localStorage.setItem("characters", charstring);
        })
        .catch(() => {
          setIsError(true);
        });
    } else {
      setIsLoading(false);
    }
  }, [chars]);

  return (
    <>
      <header>
        <h1>
          <img src={saoLogo} alt="sword art online logo" />
        </h1>
        <div>
          <h2>Memory Game</h2>
          <h3>Pick one and try to not pick it again</h3>
        </div>
      </header>
      <Body isLoading={isLoading} chars={chars} isError={isError} />
      <footer>
        <small>
          © Sword Art Online | Unofficial Fan Project | Made by Kirito(github:{" "}
          <a href="https://github.com/Kirito-exe">Kirito-exe</a>)
        </small>
      </footer>
    </>
  );
}

export default App;
