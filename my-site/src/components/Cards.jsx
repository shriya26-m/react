import React from "react";

const Cards = ({ img, title, desc }) => {
  return (
    <div
      className="
      bg-[#f8e7ef]
      rounded-2xl
      p-2
      h-[350px]
      shadow-md
      hover:shadow-xl
      flex
      flex-col
      border border-pink-200
      group
       hover:-translate-y-2 transition duration-300 cursor-pointer
      ho
    "
    >
      {/* Icon */}
      <img src={img} alt={title} className="w-12 h-12 mb-4" />

      {/* Title */}
      <h3 className="text-2xl font-md text-[#3b1d27]">{title}</h3>

      {/* Description */}
      <p className="text-sm text-gray-700 mt-2 leading-6 p-1">{desc}</p>

      <div className="flex-1"></div>

      {/* --- Button with Learn More Hover Effect --- */}
      <div className="flex items-center gap-2 mt-4">
        <span
          className="
            text-xs 
            font-medium
            text-blue-900
            max-w-0 
            overflow-hidden 
            whitespace-nowrap 
            transition-all 
            duration-300 
            group-hover:max-w-[100px]
          "
        >
          Learn more
        </span>

        <button>
          <span
            className="
              w-5 h-5 
              flex items-center justify-center 
              rounded-full 
              bg-pink-800 
              text-white 
              transition-all 
              duration-300 
              group-hover:bg-purple-800 
              group-hover:translate-x-1
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              width="14"
              height="14"
              fill="currentColor"
            >
              <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
};

export default Cards;
