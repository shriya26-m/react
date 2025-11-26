export default function Partners() {
  return (
    <div className="partners w-full pl-48 pr-48">
      {/* Heading */}
      <h2 className="partnersText text-xl ">
        <p className="text-2xl px-18 justify-center">
          Uniting the capabilities of more than 6,000 leading technology partners
          to deliver best-in-class solutions — backed by top industry certifications
        </p>
      </h2>

      {/* Marquee */}
      <div className="overflow-hidden bg-gray-50 mt-6">
        <div className="max-w-8xl mx-auto">
          <marquee
            behavior="scroll"
            direction="right"
            scrollamount="8"
            onMouseOver={(e) => e.target.stop()}
            onMouseOut={(e) => e.target.start()}
          > 
            <div className="flex items-center gap-12">
              <a href="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
                  alt="Microsoft"
                  className="h-12 w-20"
                />
              </a>

              <a href="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
                  alt="Google"
                  className="h-18 w-50"
                />
              </a>

              <a href="#">
                <img src="/assets/adobe.png" alt="Adobe" className="h-16 w-auto" />
              </a>

              <a href="#">
                <img
                  src="https://tse3.mm.bing.net/th/id/OIP.UK2VPbS6zcgYNj8pNR8N_AHaFG?pid=ImgDet&w=191&h=131&c=7&o=7&rm=3"
                  alt="Samsung"
                  className="h-20 w-100"
                />
              </a>

              <a href="#">
                <img
                  src="https://www.bing.com/th/id/OIP.scm3p_5F9sdExikW8qZVdAHaHa?w=176&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
                  alt="Amazon"
                  className="h-16 w-50"
                />
              </a>

              <a href="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
                  alt="Apple"
                  className="h-12 w-16"
                />
              </a>

              <a href="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
                  alt="IBM"
                  className="h-12 w-40"
                />
              </a>

              <a href="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg"
                  alt="Oracle"
                  className="h-12 w-40"
                />
              </a>
            </div>
          </marquee>

          {/* View All Button */}
          <div className="group flex justify-center mt-8 mb-16 gap-2">
            <a
              href="#"
              className="flex items-center text-sm font-semibold hover:font-bold gap-2"
            >
              <span>View all partners</span>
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
      </div>
    </div>
  );
}
