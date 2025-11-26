import React from 'react'
import { useState, useCallback } from "react";
const Counter = () => {

      const [text, setText] = useState("");

  const handleSearch = useCallback(() => {
    console.log("Searching for:", text);
  }, [text]);
  return (
    <div  className="flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg round ed-xl p-6 w-full max-w-md">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something"
          className="w-full border border-gray-300 rounded-lg p-2 mb-3 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <ChildButton onSearch={handleSearch} />
      </div>
    </div>
  );
};

const ChildButton = React.memo(({ onSearch }) => {
  console.log("Child Button Rendered");

  return (
    <button
      onClick={onSearch}
      className="w-full py-2 bg-purple-500 text-white font-semibold rounded-lg hover:bg-purple-600 transition"
    >
      Search
    </button>
  );
});
 

export default Counter
