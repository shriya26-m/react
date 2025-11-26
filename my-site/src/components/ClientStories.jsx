export default function ClientStories() {
  const logos = [
    { src: "/assets/accuweather.png", alt: "Accuweather" },
    { src: "/assets/cub.png", alt: "Cub Foods" },
    { src: "/assets/ftd.png", alt: "FTD" },
    { src: "/assets/boyne-resorts.png", alt: "Boyne Resorts" },
    { src: "/assets/apreehealth.png", alt: "Apree Health" },
  ];

  return (
    <>
      {/* Heading Section */}
      <div className="text-center py-10">
        <div className="flex flex-col items-center gap-2">

          <div className="flex items-center gap-2 py-8">
            <div className="w-4 h-4 flex rounded-full bg-pink-900 p-[3px]">
              <div className="w-full h-full rounded-full bg-white"></div>
            </div>
            <div className="text-sm font-semibold text-gray-800">
              CLIENT STORIES
            </div>
          </div>

          <p className="text-2xl text-[#1a1a1a] tracking-tight leading-snug font-lg font-semibold mx-auto">
            Trusted by over 30,000 global clients, ranging from small and medium
            businesses <br /> to the public sector and enterprise organizations
          </p>

        </div>
      </div>

      {/* Logos Section */}
      <div className="text-center mt-0">
        <div className="flex flex-wrap justify-center items-center gap-14 px-12">

          {logos.map((logo, index) => (
            <span
              key={index}
              className="transition-transform duration-300 ease-in-out hover:scale-90"
            >
              <a href="#" className="block">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-w-[226.978px] h-20 transition-all duration-300 ease-in-out"
                />
              </a>
            </span>
          ))}

        </div>

        {/* CTA Link */}
        <div className="group flex justify-center mt-6 gap-2">
          <a
            href="#"
            className="flex items-center text-xs font-semibold gap-2 hover:font-semibold"
          >
            <span>View all client stories</span>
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
    </>
  );
}
