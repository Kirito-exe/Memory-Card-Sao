import {  useState } from "react";
import "../css/body.css"
import Grid from "./Grid.jsx";

export default function Body({isLoading,chars}) {

  
  const [key,setKey] = useState(crypto.randomUUID());
  if (isLoading) {
    return <section>Loading......</section>;
  }
  if (!isLoading) {
    return (
      <>
      <Grid chars={chars} key={key} setKey={(value)=>setKey(value)} />
      </>
    );
  }
}
