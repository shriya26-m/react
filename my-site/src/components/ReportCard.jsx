export default function ReportCard({ category, title, buttonText }) {
  return (
    <div className="group rounded-xl  p-5 transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg  overflow-visible px-16 bg-gray-100 -mt-18">
      
      <h2 className="text-lg text-black-800 mb-1 font-semibold">{category}</h2>

      <h2 className="font-bold text-md mb-4 leading-snug">
        {title}
      </h2>

      <button className="group flex items-center gap-2 px-3 py-1.5 text-purple-800 rounded-full transition-all duration-300 hover:bg-gray-100">
        
        <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-xs font-semibold text-xs">
          {buttonText}
        </span>

        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-pink-800 text-white font-bold group-hover:translate-x-1 group-hover:bg-purple-800">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="18px"
            viewBox="0 -960 960 960"
            width="18px"
            fill="#FFFFFF"
          >
            <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
          </svg>
        </span>

      </button>
    </div>
  );
}
