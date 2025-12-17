import React from "react";

const FunctionBinding = () => {
  const showMessage = () => {
    console.log("Function called using onClick");
  };

  return (
    <button onClick={showMessage}>
      Call Function
    </button>
  );
};

export default FunctionBinding;
