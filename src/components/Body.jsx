import fetchGif from "./fetchData.jsx";
import { characters } from "./charData.jsx";
import { useEffect, useState } from "react";
import Card from "./card.jsx";
import "../css/body.css"

export default function Body() {
  const [isLoading, setIsLoading] = useState(true);
  const [chars, setChars] = useState({...characters});
  useEffect(() => {
    Promise.all(Object.values(chars).map(child=>fetchGif(child.id))).then(
      (values) => {
        setIsLoading(false);
        let count = -1;
        for (let i of Object.keys(chars)) {
          chars[i]["link"] = values[++count]
        }
      },
    );
  }, [chars]);
  if (isLoading) {
    return <section>Loading......</section>;
  }
  if (!isLoading) {
    return (
      <section className="grid">
        {
          (function(){
            const arr=[];
            for(const [key,value] of Object.entries(chars)){
              arr.push(<Card link={value.link} name={key} key={value.id}/>)
            }
            return arr;
          }())
        }
      </section>
    );
  }
}
