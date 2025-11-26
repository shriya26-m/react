import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";


export default function Navbar() {
  const [openTools, setOpenTools] = useState(false);
  const [openSupport, setOpenSupport] = useState(false);
  const [openCountry, setOpenCountry] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  // refs for detecting outside click
  const toolsRef = useRef(null);
  const supportRef = useRef(null);
  const countryRef = useRef(null);

  // CLOSE DROPDOWNS ON OUTSIDE CLICK
  useEffect(() => {
    function handleClickOutside(e) {
      if (toolsRef.current && !toolsRef.current.contains(e.target)) {
        setOpenTools(false);
      }
      if (supportRef.current && !supportRef.current.contains(e.target)) {
        setOpenSupport(false);
      }
      if (countryRef.current && !countryRef.current.contains(e.target)) {
        setOpenCountry(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-md px-2 w-full">
      {/* -------- TOP BAR -------- */}
      <div className="top-bar flex justify-between items-center py-2">
        <h1 className="text-sm text-gray-600">1.800.INSIGHT</h1>

        <ul className="flex gap-6 text-sm items-center">

          <li><Link to="/" className="hover:text-pink-900 transition">Login</Link></li>
          <li><Link to="/about" className="hover:text-pink-900 transition">Create an account</Link></li>

          {/* TOOLS DROPDOWN */}
          <li className="relative cursor-pointer" ref={toolsRef} onClick={() => setOpenTools(!openTools)}>
           <div className="flex items-center gap-1 hover:text-blue-900 transition cursor-pointer">
           <span>Tools</span>
           <span>

           <svg className="c-icon w-5 h-5 " viewBox="0 0 192 512">
             <polygon points="0,208 96,304 192,208"></polygon>
           </svg></span>
          </div>

            {openTools && (
              <ul className="absolute right-1 top-6 bg-gray-600  text-white shadow-md p-3 w-40 rounded-md z-20">
                <li className="py-1 hover:bg-black"><Link to="/tools/analytics">Analytics</Link></li>
                <li className="py-1 hover:bg-black"><Link to="/tools/research">Research</Link></li>
                <li className="py-1 hover:bg-black"><Link to="/tools/calculator">Calculator</Link></li>
              </ul>
            )}
          </li>

          {/* SUPPORT DROPDOWN */}
          <li className="relative cursor-pointer" ref={supportRef} onClick={() => setOpenSupport(!openSupport)}>

          <div className="flex items-center gap-1 hover:text-pink-900 transition cursor-pointer">
           <span>Support</span>

           <svg className="c-icon w-5 h-5" viewBox="0 0 192 512">
             <polygon points="0,208 96,304 192,208"></polygon>
           </svg>
          </div>


            {openSupport && (
              <ul className="absolute right-1 top-6 bg-gray-800 text-white shadow-md p-3 w-40 rounded-md z-20">
                <li className="py-1 hover:bg-black"><Link to="/faq">FAQ</Link></li>
                <li className="py-1 hover:bg-black"><Link to="/help">Help Center</Link></li>
                <li className="py-1 hover:bg-black"><Link to="/contact">Contact Us</Link></li>
              </ul>
            )}
          </li>


          {/* COUNTRY DROPDOWN */}
<li
  className="relative cursor-pointer"
  ref={countryRef}
  onClick={() => setOpenCountry(!openCountry)}
>
  <div className="dropdown">

    <button className="navbtn flex items-center gap-1">
      <img
        src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg"
        alt="US"
        className="c-flag w-5 h-4"
      />

      <svg className="c-icon w-5 h-5" viewBox="0 0 192 512">
        <polygon points="0,208 96,304 192,208"></polygon>
      </svg>
    </button>

    {openCountry && (
      <div
        className="dropdown-content absolute right-0 mt-2 bg-white shadow-lg border p-4 w-48 rounded z-30"
      >
        <label htmlFor="country" className="text-sm font-medium">Country</label>
        <select
          id="country"
          className="w-full border px-2 py-1 mt-1 mb-3 rounded"
        >
          <option value="">Select Country</option>
          <option value="usa">United States</option>
          <option value="india">India</option>
          <option value="germany">Germany</option>
          <option value="uk">United Kingdom</option>
          <option value="australia">Australia</option>
        </select>

        <label htmlFor="language" className="text-sm font-medium">Language</label>
        <select
          id="language"
          className="w-full border px-2 py-1 mt-1 mb-3 rounded"
        >
          <option value="">Select Language</option>
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
          <option value="german">German</option>
          <option value="french">French</option>
          <option value="spanish">Spanish</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
        >
          Go
        </button>
      </div>
    )}
  </div>
</li>


          {/* CART ICON */}
          <li className="cursor-pointer">
            <Link to="/about">
             <svg className="c-icon"
        xmlns="http://www.w3.org/2000/svg"
        height="20"
        viewBox="0 -960 960 960"
        width="20"
        fill="#434343"
      >
        <path
          d="M440-600v-120H320v-80h120v-120h80v120h120v80H520v120h-80ZM280-80q-33
          0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33
          0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400
          0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33
          0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM40-800v-80h131l170
          360h280l156-280h91L692-482q-11 20-29.5
          31T622-440H324l-44 80h480v80H280q-45 0-68.5-39t-1.5-79l54-98-144-304H40Z"
        />
      </svg> 
            </Link>
          </li>
        </ul>
      </div>

      {/* -------- BOTTOM BAR -------- */}
<div className="bottom-bar flex justify-between items-center h-14 w-full ">

     
        {/* LOGO */} 
        <div className="logo  h-12 w-24 py-1.5">
        
             <svg viewBox="0 -20 460 140" className="c-logo">
              <g>
                <g id="Symbol">
                  <path
                    fill="#721357"
                    d="M60.6,89.7V42.9h11.8v46.7H60.6z M73.6,11c0-4-3.1-7.2-7.1-7.2c-4,0-7.2,3.2-7.2,7.2c0,4,3.2,7.1,7.2,7.1 C70.5,18.1,73.6,15,73.6,11z"
                  ></path>
                  <path
                    fill="#AE0A46"
                    d="M35.4,6.3V53H23.6V6.3H35.4z M22.3,84.9c0,4,3.1,7.2,7.1,7.2c4,0,7.2-3.2,7.2-7.2c0-4-3.2-7.1-7.2-7.1 C25.4,77.9,22.3,81,22.3,84.9z"
                  ></path>
                  <path
                    fill="#D40E8C"
                    d="M89.7,35.4H42.9V23.6h46.7V35.4z M11,22.3c-4,0-7.2,3.1-7.2,7.1c0,4,3.2,7.2,7.2,7.2c4,0,7.1-3.2,7.1-7.2 C18.1,25.4,15,22.3,11,22.3z"
                  ></path>
                  <path
                    fill="#AF0E2E"
                    d="M6.3,60.6H53v11.8H6.3V60.6z M84.9,73.6c4,0,7.2-3.1,7.2-7.1c0-4-3.2-7.2-7.2-7.2c-4,0-7.1,3.2-7.1,7.2 C77.9,70.5,81,73.6,84.9,73.6z"
                  ></path>
                </g>
                <g id="Wordmark">
                  <path
                    fill="#3E332D"
                    d="M120.2,89.7V6.3h13.7v83.4H120.2z M273.7,13.2c0-4.3-3.4-7.8-7.7-7.8 c-4.3,0-7.8,3.5-7.8,7.8c0,4.3,3.5,7.7,7.8,7.7C270.3,20.9,273.7,17.5,273.7,13.2z M272.6,89.7V30.8h-13.3v58.8H272.6z  M197.3,54.2L197.3,54.2c0-16.2-10.3-25-27.4-25c-11.9,0-21.3,5.4-22.5,5.9v54.6h13.3v-47c1.4-0.6,5.4-2.2,9.9-2.2 c9,0,13.5,5,13.5,13.6v35.6h13.3V54.2z M399.9,54.2c0-15.4-10.8-25.1-24.6-25.1c-8,0-11.7,2.4-12,2.5V3.2h-13.3v86.4h13.3v-47 c0.4-0.2,4.4-2.2,9.5-2.2c8.9,0,13.9,4.8,13.9,13.6v35.6H400L399.9,54.2L399.9,54.2z M249.3,73c0-9.9-7.1-14.2-14.2-17.3 c-1.2-0.5-5.1-2.1-5.7-2.4c-5-2.1-8.5-3.6-8.5-7.6c0-3,2.4-5.8,9.4-5.8c6.8,0,12.7,3.5,13.3,3.8l4.9-9.2c-0.4-0.2-6.9-5.3-19-5.3 c-12.9,0-21.8,7-21.8,17.6c0,9.5,6.7,13.7,13.1,16.3c0.8,0.3,6.4,2.7,7.7,3.2c5,2,7.5,4.1,7.5,7.4c0,3.6-3.3,6.9-10.5,6.9 c-7.5,0-13.9-4.2-14.9-4.8l-5,9.2c0.7,0.6,8.9,6.3,21.5,6.3C239.9,91.2,249.3,84.5,249.3,73z M337.1,35.1v50.3 c0,18.1-8.2,30.9-29.4,30.9c-8.3,0-14.3-1.6-15.4-1.8v-10.9c1.4,0.4,7.5,2,13.7,2c13.2,0,17.8-6.6,17.8-15.6v-1.1 c-0.9,0.4-5,2.3-11.4,2.3c-19,0-29.4-14.2-29.4-31c0-17.7,11-31.1,30.9-31.1C325.7,29.2,335.6,34.3,337.1,35.1z M323.9,42.7 c-0.8-0.4-4.8-2.2-10.2-2.2c-9.9,0-17.2,7.3-17.2,19.8c0,13.3,8.4,19.6,17.2,19.6c5.2,0,9.8-1.8,10.2-2.2V42.7z M425.1,41.7h15 V30.8H425V13.2h-13.1v53c0,16.1,7.2,23.5,23,23.5c0.5,0,5.3,0,5.3,0V78.6c-10.7,0-15-3.1-15-14.1L425.1,41.7z"
                  ></path>
                </g>
              </g>
            </svg>
        
        </div>

      {/* MIDDLE MENU  */}
      {!isSearchActive && (
        <div className="justify-between">
          <ul className="flex gap-8 text-lg items-center">
            {[
              "What we do",
              "Client stories",
              "Content & Resource",
              "Connect with us",
              "Shop",
            ].map((item) => (
              <li
                key={item}
                className="relative group hover:text-blue-900 cursor-pointer"
              >
                {item}
                <span
                  className="absolute left-0 right-0 -bottom-3.5 h-[5px]  
                    overflow-hidden bg-linear-to-r from-blue-700 via-purple-700 to-pink-600
                    translate-y-full invisible transition-all duration-300 
                    group-hover:translate-y-0 group-hover:visible"
                ></span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* SEARCH */}
      <div
        className={`search-bar flex h-8 border border-gray-400 transition-all duration-300 ease-in-out
          ${isSearchActive ? "w-full mx-2" : "w-100"}
          focus-within:border-blue-500 focus-within:shadow-[0_0_0_2px_rgba(59,130,246,0.4)]`}
      >
        <input
          type="text"
          placeholder="Search for products and more..."
          onFocus={() => setIsSearchActive(true)}
          onBlur={() => setIsSearchActive(false)}
          className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400
            placeholder:text-[0.80rem] placeholder:tracking-wide px-2"
        />

        <div className="search-icon w-9 h-8 bg-[#ae0a46] flex justify-center items-center cursor-pointer
             transition duration-200 ease-in-out hover:scale-105 hover:bg-black">
          <button>
            {/* Search Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF">
              <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
 
   
       </nav>
      

  

  
  );
}


