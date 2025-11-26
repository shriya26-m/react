export default function AboutSection() {
  return (
    <div className="px-24 mt-20">

      {/* ---------- TOP HEADING SECTION ---------- */}
      <div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 flex rounded-full bg-pink-800 p-[3px]">
            <div className="w-full h-full rounded-full bg-white"></div>
          </div>
          <div className="font-semibold text-gray-800">ABOUT US</div>
        </div>

        <h2 className="text-[58px] font-bold leading-tight">Success rooted</h2>
        <h2 className="text-[58px] font-bold leading-tight mb-4">
          in our culture
        </h2>

        <p className="text-gray-700 leading-relaxed">
          With our values of Hunger, Heart, and Harmony, we’re <br />
          building a brighter future for organizations and <br />
          communities around the world.
        </p>
      </div>

      {/* ---------- ABOUT CARDS SECTION ---------- */}
      <div className="mt-16 flex flex-wrap gap-10 mb-4">

        {/* LEFT CARD */}
        <div className="w-full md:w-[45%] group">
          <img
            className="rounded-lg w-full"
            src="/assets/gettyimages-1367238771-640x640.avif"
            alt="Insight"
          />

          <h2 className="text-xl px-2 mt-6 mb-4">Get to know Insight</h2>

          <p className="px-2 text-gray-700">
            Discover how our impact extends beyond technology solutions as we
            strive to create purposeful change in our community and beyond.
          </p>

          <button className="group flex items-center mt-6 gap-2 px-2 py-1.5 text-purple-800 rounded-full transition-all duration-300 hover:bg-gray-100">
            <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-600 group-hover:max-w-xs font-semibold text-xs">
              Learn about Insight
            </span>
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-pink-800 text-white font-bold group-hover:bg-purple-800 transition group-hover:translate-x-1">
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
        {/* RIGHT CARD */}
        <div className="w-full md:w-[45%] group">
          <img
            className="rounded-lg w-full"
            src="/assets/gettyimages-1151512232-640x640.avif"
            alt="Career"
          />

          <h2 className="text-xl px-2 mt-6 mb-4">Let's grow together</h2>

          <p className="px-2 text-gray-700">
            Our people are our greatest strength. Join us on an ambitious
            journey to transform the tech industry.
          </p>

          <button className="group flex items-center gap-2 mt-6 px-2 py-1.5 text-purple-800 rounded-full transition-all duration-300 hover:bg-gray-100">
            <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-xs font-semibold text-xs">
              Discover career opportunities
            </span>
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-pink-800 text-white font-bold group-hover:bg-purple-800 transition group-hover:translate-x-1">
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
      </div>
    </div>
  );
}
