import React from 'react'
import "./card.css"
import mern from "../../assets/mern.png"

function card({title,image,id}) {
  return (
    <div className="card">
        <h1>{title}</h1>
        <div className="hovercard">
            <img src={image} alt="" id={id}/>
        </div>
    </div>
  )
}

export default card
