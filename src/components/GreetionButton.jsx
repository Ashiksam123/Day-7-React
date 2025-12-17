import React from "react";

const GreetingButton = () => {
  const greet = (name) => {
    console.log(`Hello, ${name}`);
  };

  return (
    <button onClick={() => greet("John")}>
      Greet John
    </button>
  );
};

export default GreetingButton;
