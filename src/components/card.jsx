import { useState } from "react"

export default function Card({link,name,parentKey,setParentKey}){
    const [clickStatus,setClickStatus] = useState(false)
    function onCardClick(){
        if(clickStatus===false){
            setClickStatus(true)
            console.log("clicked only once rn")
        } else{
            console.log("damn clicked twice")
            setParentKey(crypto.randomUUID());
        }
    }
    return(
        <div className="card" onClick={onCardClick}>
            <img src={link} alt={name}/>
            <div>
                <h2>{name}</h2>
            </div>
        </div>
    )
}