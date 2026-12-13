import {  useState } from "react";
import Card from "./card.jsx";
import "../css/body.css"

export default function Body({isLoading,chars}) {
  
  const [key,setKey] = useState(crypto.randomUUID());
  if (isLoading) {
    return <section>Loading......</section>;
  }
  if (!isLoading) {
    return (
      <section className="grid" key={key}>
        {
          (function(){
            const arr=[];
            for(const [key,value] of Object.entries(chars)){
              arr.push(<Card link={value.link} name={key} key={value.id} parentKey={key} setParentKey={(value)=>{setKey(value)}} />)
            }
            arr.sort(() => Math.random() - 0.5);
            return arr;
          }())
        }
      </section>
    );
  }
}
