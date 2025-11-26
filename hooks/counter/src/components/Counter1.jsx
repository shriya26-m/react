import React from 'react'
import { useState, useCallback } from "react";

const Counter1 = () => {
   const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Button clicked");
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <p className="text-xl font-bold mb-4 text-center">Count: {count}</p>

        <button
          onClick={() => setCount(count + 1)}
          className="w-full py-2 mb-4 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
        >
          Increase
        </button>

        <Child onClick={handleClick} />
      </div>
    </div>
  );
}

const Child = React.memo(({ onClick }) => {
  console.log("Child Rendered");
  return (
    <button
      onClick={onClick}
      className="w-full py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition"
    >
      Child Button
    </button>
  );
});

export default Counter1
