import React, { useState } from "react";

const DisableAfterClick = () => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    console.log("Button Clicked");
  };

  return (
    <button onClick={handleClick} disabled={isClicked}>
      {isClicked ? "Button Clicked" : "Click Me"}
    </button>
  );
};

export default DisableAfterClick;
