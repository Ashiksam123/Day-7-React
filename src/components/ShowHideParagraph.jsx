import React, { useState } from "react";

const ShowHideParagraph = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleParagraph = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={toggleParagraph}>
        {isVisible ? "Hide" : "Show"} Paragraph
      </button>

      {isVisible && (
        <p>This is a toggleable paragraph. Now you see me!</p>
      )}
    </div>
  );
};

export default ShowHideParagraph;
