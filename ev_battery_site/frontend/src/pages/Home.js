
import React, { useState } from "react";

export default function Home(){
  const [input,setInput]=useState("");
  const [result,setResult]=useState("");

  const callAI = async ()=>{
    const res = await fetch("http://localhost:5000/api/ai-recommend",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({vehicle:input})
    });
    const data = await res.json();
    setResult(data.result);
  };

  return (
    <div style={{padding:20}}>
      <h1>Universal EV Battery Platform</h1>
      <input onChange={e=>setInput(e.target.value)} />
      <button onClick={callAI}>Ask AI</button>
      <p>{result}</p>
    </div>
  );
}
