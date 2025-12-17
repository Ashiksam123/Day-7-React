import React, { useState } from "react";

const ClickCounter = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <p>Button clicked {count} {count === 1 ? "time" : "times"}</p>
    </div>
  );
};

export default ClickCounter;
