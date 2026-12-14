import { useEffect, useState } from "react";
import Card from "./card";

export default function Grid({
  chars,
  setKey,
  setCurrent,
  current,
  highest,
  setHighest,
}) {
  const [renderArr, setRenderArr] = useState(() => {
    const newArr = [];
    for (const [key, value] of Object.entries(chars)) {
      newArr.push(
        <Card
          link={value.link}
          name={key}
          key={value.id}
          parentKey={key}
          setParentKey={(value) => {
            setKey(value);
          }}
        />,
      );
    }
    newArr.sort(() => Math.random() - 0.5);
    return newArr;
  });
  useEffect(() => {
    const allCard = document.querySelectorAll(".card");
    function count() {
      setCurrent(current + 1);
    }
    allCard.forEach((card) => {
      card.addEventListener("click", count);
    });
    return () => {
      allCard.forEach((card) => {
        card.removeEventListener("click", count);
      });
    };
  }, [current, setCurrent]);
  useEffect(() => {
    if (current > highest) {
      setHighest(current - 1);
    }
    setCurrent(0);
    console.log("use effect in grid ran");
  }, [setCurrent, setHighest]);
  useEffect(() => {
    const allCard = document.querySelectorAll(".card");
    function randomSort() {
      const copyRender = [...renderArr];
      copyRender.sort(() => Math.random() - 0.5);
      setRenderArr(copyRender);
    }
    allCard.forEach((card) => {
      card.addEventListener("click", randomSort);
    });
    return () => {
      allCard.forEach((card) => {
        card.removeEventListener("click", randomSort);
      });
    };
  }, [renderArr]);

  return <section className="grid">{renderArr}</section>;
  /*
    <section className="grid" key={key}>
        {
          (function(){
            const arr=[];
            for(const [key,value] of Object.entries(chars)){
              arr.push(<Card link={value.link} name={key} key={value.id} parentKey={key} setParentKey={(value)=>{setKey(value)}} />)
            }
            return arr;
          }())
        }
      </section>
      */
}
