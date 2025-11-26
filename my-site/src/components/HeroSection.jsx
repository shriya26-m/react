export default function HeroSection() {
  return (
    <div
      className="hero-section flex flex-col lg:flex-row justify-between gap-8 px-12 py-48 mt-0 bg-cover bg-center "
      style={{ backgroundImage: "url('/assets/WhatsApp .jpeg')" }}

    >
      {/* LEFT SECTION */}
      <div className="flex-1 flex flex-col justify-between p-8 rounded-2xl shadow-sm max-w-[500px]  backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-bold mb-2">Let’s do big things together.</h1>

          <p className="text-gray-700 leading-relaxed">
            Your transformation begins here. Our technical experts are ready to help you accelerate
            tomorrow with the technology solutions you need to achieve more today.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-3 mt-4">
            <button className="bg-pink-800 px-4 py-2 rounded-full text-xs text-white hover:bg-purple-800 transition">
              Create an Account
            </button>

            <button className="px-4 py-2 rounded-full border border-gray-800 bg-gray-200 text-pink-900 hover:bg-gray-300 transition">
              <p className="text-xs font-semibold">Login</p>
            </button>

            <button className="group flex items-center gap-2 px-4 py-2 text-black">
              <strong className="text-sm font-semibold">Contact Us</strong>

              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-pink-800 text-white font-bold transition group-hover:translate-x-1 group-hover:bg-purple-800">
                <svg xmlns="http://www.w3.org/2000/svg" height="20px" width="20px" viewBox="0 -960 960 960" fill="#FFFFFF">
                  <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex-1 flex flex-col justify-between p-4 rounded-2xl shadow-sm max-w-[540px]  backdrop-blur-sm ">
        <div>
          <img
            src="/assets/public-sector.png"
            alt="Insight Public"
            className="w-12 h-14 rounded-lg mb-4"
          />

          <h2 className="text-lg font-bold text-gray-900 leading-snug mb-2">
            Serve your community with <br /> Insight Public Sector.
          </h2>

          <p className="text-gray-700 leading-relaxed">
            Discover how you can better serve your government agencies, schools, and more with modern IT.
          </p>

          <div className="flex flex-wrap gap-3 mt-4">
            <button className="bg-pink-800 px-6 py-2 rounded-full text-xs text-white hover:bg-purple-800 transition">
              Explore IPS Solutions
            </button>

            <button className="group flex items-center gap-2 px-4 py-2 text-black">
              <strong className="text-sm font-semibold">Shop all contracts</strong>

              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-pink-800 text-white font-bold transition group-hover:translate-x-1 group-hover:bg-purple-800">
                <svg xmlns="http://www.w3.org/2000/svg" height="20px" width="20px" viewBox="0 -960 960 960" fill="#FFFFFF">
                  <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
