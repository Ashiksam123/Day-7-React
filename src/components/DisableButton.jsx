import React, { useState } from "react";

const DisableButton = () => {
  const [isDisabled, setIsDisabled] = useState(false);

  const handleClick = () => {
    console.log("Button clicked!");
    setIsDisabled(true);
  };

  return (
    <button onClick={handleClick} disabled={isDisabled}>
      {isDisabled ? "Disabled" : "Click Me"}
    </button>
  );
};

export default DisableButton;
