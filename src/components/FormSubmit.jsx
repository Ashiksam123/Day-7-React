import React, { useState } from "react";

const FormSubmit = () => {
  const [inputValue, setInputValue] = useState("");
  const [submittedValue, setSubmittedValue] = useState("");

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedValue(inputValue);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Enter text"
        />
        <button type="submit">Submit</button>
      </form>

      {submittedValue && (
        <p>Submitted Value: {submittedValue}</p>
      )}
    </div>
  );
};

export default FormSubmit;
