import React from "react";

const EventObject = () => {
  const handleClick = (event) => {
    console.log(event);
  };

  return (
    <button onClick={handleClick}>
      Show Event Object
    </button>
  );
};

export default EventObject;
