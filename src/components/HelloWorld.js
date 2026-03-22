import React from 'react'

function HelloWorld(props){
  
  const greeting = "Hello World";
  const introduction = "My name is Abhinav";
  const link = "https://www.google.com";

  return (
    <div>
        <div>{greeting}!</div>
        <div>This is added using props, {props.name}</div>
        <div>{introduction}</div>
        <a href={link} target="_blank" rel="noopener noreferrer">Google</a>
    </div>
  )
}

export default HelloWorld