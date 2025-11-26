export default function InsightSection() {
  return (
    <section className="flex flex-col lg:flex-row justify-between items-center pb-0 px-4 max-w-6xl mx-auto gap-10 overflow-visible">
      
      {/* Left Image */}
      <div className="w-full lg:w-1/2 flex justify-center">
        <img
          src="assets/amol-ajgaonkar-insight-on-podcast-charm.png"
          alt="Insight Podcast"
          className="max-w-full h-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-1/2 text-black space-y-6">

        {/* Pink Dot + Label */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 flex rounded-full bg-pink-900 p-[3px]">
            <div className="w-full h-full rounded-full bg-white"></div>
          </div>
          <span className="font-semibold text-sm text-gray-700">
            INSIGHT ON
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          ‘Stratlock’ and the AI Asterisk: Why Pilots Fail — and What Pragmatic
          Leaders Do Differently
        </h2>

        {/* Paragraph */}
        <p className="text-gray-700 text-lg leading-relaxed">
          Is your AI strategy in “stratlock”? CTO Amol Ajgaonkar reveals why most AI
          pilots fail — and how leaders can drive real business outcomes with a
          pragmatic, iterative approach.
        </p>

        {/* Button */}
        <div className="group flex justify-center lg:justify-start gap-2 mt-4">
          <a href="#" className="flex items-center text-sm font-semibold gap-2">
            <span>Get all the podcast</span>

            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-pink-800 text-white font-bold group-hover:translate-x-1 group-hover:bg-purple-800 transition">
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
          </a>
        </div>
      </div>
    </section>
  );
}
