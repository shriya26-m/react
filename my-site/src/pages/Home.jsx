import Cards from "../components/Cards";
import { cardData } from "../data/cardData";
import Partners from "../components/Partners";
import InsightSection from "../components/InsightSection";
import ReportsCards from "../components/ReportsCards";
import ClientStories from "../components/ClientStories";
import ShopBanner from "../components/ShopBanner";
import AboutSection from "../components/AboutSection";
import HeroSection from "../components/HeroSection";

export default function Home() {
  return (
    <div className="w-full">

      {/* Hero Section */}
      <div className="relative h-screen w-full bg-cover bg-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="/assets/gettyimages-1151511596-640_adpp.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-linear-to-t from-pink-800/80 to-black/20"></div>

        <div className="relative z-10 flex flex-col items-start justify-center h-full px-10 md:px-24">

          <h1 className="text-white text-4xl md:text-6xl font-extrabold mb-4 leading-tight max-w-3xl">
            <p>One partner.</p>
            <p>Infinite possibilities.</p>
          </h1>

          <h2
            className="text-lg md:text-xl text-white mb-6 leading-relaxed max-w-lg"
            style={{ fontFamily: "allumi-2-std" }}
          >
            With an integrated IT strategy, you can reduce complexity, scale
            faster, and achieve more.
          </h2>

          <div className="flex flex-wrap gap-3">
            <button className="px-5 py-2 border border-white text-white rounded-full hover:bg-purple-600 hover:border-purple-600 transition">
              Discover our capabilities
            </button>
            <button className="px-5 py-2 border border-white text-white rounded-full hover:bg-purple-600 hover:border-purple-600 transition">
              Buy product
            </button>
          </div>
        </div>

        <a
          href="#next-section"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white text-center"
        >
          <p className="text-sm">Explore</p>
          <svg
            className="mx-auto mt-1"
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            width="24px"
            fill="#fff"
            viewBox="0 -960 960 960"
          >
            <path d="M480-80 200-360l56-56 184 183v-647h80v647l184-184 56 57L480-80Z" />
          </svg>
        </a>
      </div>

      {/* Section 1 */}
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <h1
          className="text-3xl md:text-4xl leading-tight text-black"
          style={{ fontFamily: "'greycliff-cf', Arial, sans-serif" }}
        >
          As the leading Solutions Integrator, our experts solve our clients'
          technology challenges by combining the right hardware, software, and
          services.
        </h1>
      </div>

      {/* Section 2 */}
      <section className="flex flex-col lg:flex-row justify-between items-center gap-8 px-14 lg:px-18 ">
        <div className="lg:w-1/2 space-y-5 p-4 md:p-6 lg:p-10">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-pink-900 p-0.5 flex justify-center items-center">
              <div className="w-full h-full bg-white rounded-full"></div>
            </div>
            <span className="text-xs font-semibold text-gray-700 tracking-wide">
              SOLUTIONS
            </span>
          </div>

          <h2
            className="text-5xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: "'greycliff-cf', Arial, sans-serif" }}
          >
            See and surpass <br /> what’s possible
          </h2>

          <button className="bg-pink-700 hover:bg-purple-700 text-white text-xs font-semibold px-6 py-3 rounded-full transition">
            Explore all of what we do
          </button>
        </div>

        <div className="lg:w-1/2">
          <p className=" text-2xl text-gray-700 leading-normal pr-14">
           We’ll align your business with the right technology and solutions to modernize, compete, and grow. Discover why top organizations across industries have trusted Insight as their go-to partner to achieve their most ambitious technology goals.
          </p>
        </div>
      </section>

      {/* Section 3 */}
      <div className="flex flex-col md:flex-row items-center bg-gray-100">
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/assets/mobile-device-data-and-ai-super-charm.png"
            alt="Data & AI"
            className="max-w-[60%] md:max-w-[70%] h-auto"
          />
        </div>

        <div className="w-full md:w-1/2 p-6" style={{ fontFamily: "allumi-2-std" }}>
          <h1 className="text-4xl font-bold mb-3">Data & AI</h1>
          <p className="text-gray-700 mb-4 text-xl pr-24">
           Data is the foundation for success — offering real-time insights that can fundamentally improve operations. Develop an ecosystem that increases data visibility and flexibility, so you can simplify processes, boost efficiency, and innovate for the future.
          </p>

          <button className="group flex items-center gap-2 text-black font-semibold">
            <span className="text-xs">Learn more</span>
            <span className="flex justify-center items-center w-5 h-5 rounded-full bg-pink-800 text-white group-hover:bg-purple-800 transition">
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

  {/* Cards components/////////////////////////////////////////////////////////*/}
      <div className="w-full bg-white py-12 px-6">
        <div className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-5 
          gap-6 
          max-w-6xl 
          mx-auto
        ">
          {cardData.map((item, index) => (
            <Cards 
              key={index}
              img={item.img}
              title={item.title}
              desc={item.desc}
            />
          ))}
        </div>
      </div>


{/*Our partners/////////////////////////////////////*/}
<Partners />
<InsightSection />
<ReportsCards />
<ClientStories />
 <ShopBanner />
 <AboutSection />
 <HeroSection />
    </div>
  );
}
