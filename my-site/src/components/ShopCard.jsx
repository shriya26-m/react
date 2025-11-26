import React from "react";

export default function ShopCard({ img, title, desc }) {
  return (
    <div className="w-[293px] h-[290px] group rounded-lg transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg bg-white">
      <img
        src={img}
        alt={title}
        className="mb-3 w-full h-40 object-cover rounded-md"
      />

      <h3 className="font-semibold text-sm px-6 mb-3">{title}</h3>
      <p className="text-gray-600 text-md px-6 mb-4">{desc}</p>

      <button className="group flex items-center gap-2 px-3 text-purple-800 rounded-full transition-all duration-300 hover:bg-white">
        <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-xs text-xs font-semibold">
          Learn More
        </span>

        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-pink-800 text-white font-bold group-hover:translate-x-1 group-hover:bg-purple-800">
          <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#FFFFFF">
            <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
          </svg>
        </span>
      </button>
    </div>
  );
}
