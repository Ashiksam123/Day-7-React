import React, { useState } from "react";

const ToggleVisibility = () => {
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
        <p>This paragraph is now visible.</p>
      )}
    </div>
  );
};

export default ToggleVisibility;
