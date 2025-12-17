import React, { useState } from "react";

const InputChange = () => {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div>
      <input
        type="text"
        onChange={handleChange}
        placeholder="Type something..."
      />
      <p>Current Value: {text}</p>
    </div>
  );
};

export default InputChange;
