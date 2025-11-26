export default function ShopBanner() {
  return (
    <section className="mx-auto px-24 py-8 grid md:grid-cols-1 gap-4 items-center bg-indigo-100 overflow-visible">

      {/* LEFT TEXT CONTENT */}
      <div className="flex-1 flex flex-col justify-between p-8 max-w-[500px]">
        
        {/* Tag */}
        <div className="flex items-center py-6 gap-2">
          <div className="w-4 h-4 flex rounded-full bg-pink-800 p-[3px]">
            <div className="w-full h-full rounded-full bg-indigo-100"></div>
          </div>
          <div className="text-sm font-semibold text-gray-800">SHOP</div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-snug">
          A better way <br /> to buy IT
        </h1>

        {/* Description */}
        <p className="text-gray-700 text-lg">
          Simplify and streamline your technology procurement processes.
          We’ve made buying the tech you need easier than ever.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center mt-6 gap-4">
          <a
            href="#"
            className="bg-pink-800 text-white text-xs px-4 py-2 rounded-full font-medium shadow hover:bg-purple-900 transition"
          >
            Buy now
          </a>

          <button className="group flex items-center gap-2 px-2 py-2 text-black overflow-hidden">
            <strong className="text-xs font-semibold">
              Browse and save on tech deals
            </strong>
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-pink-800 text-white font-bold transition group-hover:translate-x-1 group-hover:bg-purple-800">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="20px"
                viewBox="0 -960 960 960"
                width="20px"
                fill="#FFFFFF"
              >
                <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* RIGHT – SHOP CARDS */}
      <div className="py-8 flex flex-wrap justify-start gap-6 bg-indigo-100 rounded-lg mb-16">

        {/* Card 1 */}
        <div className="w-[293.33px] h-[290.16px] group rounded-lg transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg bg-white">
          <img
            src="/assets/shop-buy.png"
            alt="brand"
            className="mb-3 w-full h-[140px] object-cover rounded-md"
          />
          <h3 className="font-semibold text-sm px-6 mb-3">Explore brands</h3>
          <p className="text-gray-600 text-md px-6 mb-4">
            Solutions from leading technology partners
          </p>
          <button className="group flex items-center gap-2 px-3 text-purple-800 rounded-full transition-all duration-300 hover:bg-white">
            <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-xs text-xs font-semibold">
              Learn More
            </span>
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-pink-800 text-white font-bold group-hover:translate-x-1 group-hover:bg-purple-800">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="20px"
                viewBox="0 -960 960 960"
                width="20px"
                fill="#FFFFFF"
              >
                <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
              </svg>
            </span>
          </button>
        </div>

        {/* Card 2 */}
        <div className="w-[293.33px] h-[290.16px] group rounded-lg transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg bg-white">
          <img
            src="/assets/shop-cloud.png"
            alt="cloud"
            className="mb-3 w-full h-[140px] object-cover rounded-md"
          />
          <h3 className="font-semibold text-sm px-6 mb-3">Buy cloud</h3>
          <p className="text-gray-600 text-md px-6 mb-4">
            Cloud license procurement and management
          </p>
          <button className="group flex items-center gap-2 px-3 text-purple-800 rounded-full transition-all duration-300 hover:bg-white">
            <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-xs text-xs font-semibold">
              Learn More
            </span>
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-pink-800 text-white font-bold group-hover:translate-x-1 group-hover:bg-purple-800">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="20px"
                viewBox="0 -960 960 960"
                width="20px"
                fill="#FFFFFF"
              >
                <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
              </svg>
            </span>
          </button>
        </div>

        {/* Card 3 */}
        <div className="w-[293.33px] h-[290.16px] group rounded-lg transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg bg-white">
          <img
            src="/assets/it-procurement.png"
            alt="procurement"
            className="mb-3 w-full h-[140px] object-cover rounded-md"
          />
          <h3 className="font-semibold text-sm px-6 mb-3">IT procurement</h3>
          <p className="text-gray-600 text-md px-6 mb-4">
            Discover our procurement capabilities
          </p>
          <button className="group flex items-center gap-2 px-3 text-purple-800 rounded-full transition-all duration-300 hover:bg-white">
            <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-xs text-xs font-semibold">
              Learn More
            </span>
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-pink-800 text-white font-bold group-hover:translate-x-1 group-hover:bg-purple-800">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="20px"
                viewBox="0 -960 960 960"
                width="20px"
                fill="#FFFFFF"
              >
                <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
              </svg>
            </span>
          </button>
        </div>
      </div>

    </section>
  );
}
