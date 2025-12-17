import React, { useState } from "react";

const PreventDefault = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form submitted without page reload");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Enter something" />
      <button type="submit">Submit</button>
    </form>
  );
};

export default PreventDefault;
