import "./css/App.css";
import Body from "./components/Body";
import { useEffect, useState } from "react";
import { characters } from "./components/charData";
import fetchGif from "./components/fetchData";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [chars] = useState({ ...characters });
  useEffect(() => {
    Promise.all(Object.values(chars).map((child) => fetchGif(child.id))).then(
      (values) => {
        setIsLoading(false);
        let count = -1;
        for (let i of Object.keys(chars)) {
          chars[i]["link"] = values[++count];
        }
      },
    );
  }, [chars]);

  return (
    <>
      <Body isLoading={isLoading} chars={chars} />
    </>
  );
}

export default App;
