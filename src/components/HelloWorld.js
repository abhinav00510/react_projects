import React from 'react'

function HelloWorld(props){
  
  const greeting = "Hello World";
  const introduction = "My name is Abhinav";
  const link = "https://www.google.com";

  const mystyle = {backgroundColor:'lightseagreen',margin:'10px',fontSize:'30px'};

  return (
    <div style={mystyle}>
        <div>{greeting}!</div>
        <div>This is added using props, {props.name}</div>
        <div>{introduction}</div>
        <a href={link} target="_blank" rel="noopener noreferrer">Google</a>
        <div className="callappcss">App css class Called</div>
    </div>
  )
}

export default HelloWorld