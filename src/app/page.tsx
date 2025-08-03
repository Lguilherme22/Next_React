"use client";

import { useState } from "react";

const Page = () => {
  const [inputValue, setinputValue] = useState("");
  const Clickbutton = () => {
  alert (inputValue);
  }
  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center text-3xl">
      <input
        type="text"
        className="bg-white border border-black p-3 text-3xl text-black"
        placeholder="Digite Algo"
        value={inputValue}
        onChange={(e) => setinputValue(e.target.value)}
      />
   
  {inputValue !== "" &&  <p>seu nome é : {inputValue}</p>}
      <button onClick={Clickbutton}>Mostrar valor</button>
    </div>
  );
};

export default Page;
