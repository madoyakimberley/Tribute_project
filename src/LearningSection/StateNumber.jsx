import { useState } from "react";

function StateNumber() {
  //use state is a function [value, funSetValue]=useState
  //Initial state
  console.log("state number being rendered");
  const state = useState(0); //call it returns an array []
  console.log("state is", state);
  //[value, functionToUpdate]

  const n = state[0]; //
  const updateN = state[1]; //

  console.log("state is", state);
  const increment = () => {
    console.log("Increment pressed");
    let newVal = n + 1;
    updateN(newVal);
    //document.query
    //document.inner
  };

  const decrement = () => {
    console.log("Decrement Pressed");
    let newVal = n - 1;
    updateN(newVal);
  };

  return (
    <div className=" p-4 ">
      <button
        className=" m-2 rounded-full  shadow-md  bg-red-600  text-white  font-bold active:opacity-50 cursor-pointer"
        style={{
          width: "20px",
          height: "20px",
        }}
        onClick={decrement}
      >
        -
      </button>
      <span>{n}</span>
      <button
        className=" m-2 rounded-full  shadow-md  bg-blue-600  text-white  font-bold active:opacity-50 cursor-pointer"
        style={{
          width: "20px",
          height: "20px",
        }}
        onClick={increment}
      >
        +
      </button>
    </div>
  );
}

export default StateNumber;
