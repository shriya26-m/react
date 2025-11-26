



export default function Footer() {
  return (
    <footer className=" bg-linear-to-r from-gray-800 to-gray-900 text-gray-300 mt-auto">

      {/* Pink Top Strip */}
      <div className=" bg-linear-to-r from-pink-700 to-purple-800 w-auto h-20 flex items-center justify-center">
        <h4 className="text-xl text-white">
          As the leading Solutions Integrator, we solve your unique challenges.
        </h4>
      </div>

      <div className="max-w-7xl mx-auto px-14 py-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Newsletter */}
          <div className="w-60">
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-sm mb-4">
              Sign up to receive the IT content that matters most to you. 
              You can update your preferences or unsubscribe any time. 
              The information collected will be used as described in the 
              Notice at Collection and our Privacy Policy.
            </p>

            <button className="bg-pink-800 hover:bg-pink-900 text-white px-6 py-2">
              <small>Sign up for our newsletter</small>
            </button>

            <div className="mt-6">
              <p className="text-sm mb-2">Read the magazine</p>
              <img 
                className="w-18 h-10" 
                src="./assets/techjournal.png" 
                alt="tech-journal" 
              />
            </div>
          </div>

          {/* About Insight */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About Insight</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Company overview</a></li>
              <li><a href="#" className="hover:text-white">Awards</a></li>
              <li><a href="#" className="hover:text-white">Corporate citizenship</a></li>
              <li><a href="#" className="hover:text-white">Sustainability</a></li>
              <li><a href="#" className="hover:text-white">Leadership team</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Insight Public Sector | IPS</a></li>
            </ul>
          </div>

          {/* Press Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Press and engagements</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Events</a></li>
              <li><a href="#" className="hover:text-white">Newsroom</a></li>
              <li><a href="#" className="hover:text-white">Investor relations</a></li>
              <li><a href="#" className="hover:text-white">Partnerships</a></li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Help and Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Contact us</a></li>
              <li><a href="#" className="hover:text-white">OneCall support</a></li>
              <li><a href="#" className="hover:text-white">Finance & leasing</a></li>
              <li><a href="#" className="hover:text-white">Knowledge base</a></li>
              <li><a href="#" className="hover:text-white">Insight.com Account</a></li>
              <li><a href="#" className="hover:text-white">Order tracking</a></li>
              <li><a href="#" className="hover:text-white">Return Policies</a></li>
            </ul>
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex justify-center space-x-6 mt-10">

          {/* LinkedIn */}
          <a href="#" className="text-gray-400 hover:text-white" aria-label="LinkedIn">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.7v2.2h.1c.7-1.3 2.4-2.7 5-2.7 5.3 0 6.3 3.3 6.3 7.6V24h-5V16c0-1.9 0-4.3-2.6-4.3-2.6 0-3 2-3 4.1V24h-5V8z" />
            </svg>
          </a>

          {/* Facebook */}
          <a href="#" className="text-gray-400 hover:text-white" aria-label="Facebook">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.312h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.676V1.325C24 .597 23.403 0 22.675 0z"/>
            </svg>
          </a>

          {/* Twitter */}
          <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitter">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M22.162 5.656c-.793.352-1.644.59-2.538.696a4.478 4.478 0 0 0 1.963-2.472 8.942 8.942 0 0 1-2.832 1.083A4.466 4.466 0 0 0 15.5 4c-2.48 0-4.49 2.01-4.49 4.49 0 .352.04.696.115 1.026-3.73-.187-7.04-1.974-9.26-4.69a4.468 4.468 0 0 0-.607 2.257c0 1.56.793 2.94 2.003 3.747a4.457 4.457 0 0 1-2.033-.56v.056c0 2.18 1.553 3.997 3.616 4.41a4.52 4.52 0 0 1-2.027.077c.57 1.78 2.228 3.08 4.192 3.118A8.968 8.968 0 0 1 2 19.54a12.63 12.63 0 0 0 6.84 2.004c8.207 0 12.695-6.796 12.695-12.695 0-.193-.004-.387-.013-.578a9.072 9.072 0 0 0 2.24-2.304z"/>
            </svg>
          </a>

          {/* YouTube */}
          <a href="#" className="text-gray-400 hover:text-white" aria-label="YouTube">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M23.5 6.2s-.2-1.7-.8-2.4c-.7-.8-1.5-.8-1.9-.9C17.6 2.5 12 2.5 12 2.5h-.1s-5.6 0-8.8.4c-.4 0-1.2.1-1.9.9-.6.7-.8 2.4-.8 2.4S0 8.1 0 10.1v1.8c0 2 .2 3.9.2 3.9s.2 1.7.8 2.4c.7.8 1.7.8 2.2.9 1.6.2 6.8.4 6.8.4s5.6 0 8.8-.4c.4 0 1.2-.1 1.9-.9.6-.7.8-2.4.8-2.4s.2-1.9.2-3.9V10c0-2-.2-3.8-.2-3.8zM9.7 14.6V8.7l6 2.9-6 3z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a href="#" className="text-gray-400 hover:text-white" aria-label="Instagram">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.4.4.6.2 1 .5 1.5 1 .4.4.8.9 1 1.5.2.5.4 1.2.4 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.4 2.4-.2.6-.5 1-1 1.5-.4.4-.9.8-1.5 1-.5.2-1.2.4-2.4.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.4-.4-.6-.2-1-.5-1.5-1-.4-.4-.8-.9-1-1.5-.2-.5-.4-1.2-.4-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.9.4-2.4.2-.6.5-1 1-1.5.4-.4.9-.8 1.5-1 .5-.2 1.2-.4 2.4-.4C8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7 .1 5.7.2 4.7.4 3.9.7 3 .9 2.2 1.3 1.5 2S.9 3 .7 3.9C.4 4.7.2 5.7.1 7 0 8.3 0 8.7 0 12s0 3.7.1 5c.1 1.3.3 2.3.6 3.1.2.9.6 1.7 1.3 2.4.7.7 1.5 1.1 2.4 1.3.8.3 1.8.5 3.1.6 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.3-.1 2.3-.3 3.1-.6.9-.2 1.7-.6 2.4-1.3.7-.7 1.1-1.5 1.3-2.4.3-.8.5-1.8.6-3.1.1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.3-.3-2.3-.6-3.1-.2-.9-.6-1.7-1.3-2.4-.7-.7-1.5-1.1-2.4-1.3-.8-.3-1.8-.5-3.1-.6C15.7 0 15.3 0 12 0z"/>
              <path d="M12 5.8A6.2 6.2 0 1 0 12 18.2 6.2 6.2 0 1 0 12 5.8m0-2.2a8.4 8.4 0 1 1 0 16.8 8.4 8.4 0 1 1 0-16.8zM18.4 4.6a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 1 0 0-2.88z"/>
            </svg>
          </a>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p className="mb-4 md:mb-0">&copy; 2025 Insight</p>

          <div className="flex flex-wrap justify-center space-x-4">
            <a href="#" className="hover:text-white">Your Privacy Choices</a>
            <a href="#" className="hover:text-white">All Terms & Policies</a>
            <a href="#" className="hover:text-white">Web Accessibility</a>
            <a href="#" className="hover:text-white">Tech glossary</a>
            <a href="#" className="hover:text-white">Sitemap</a>
            <a href="#" className="hover:text-white">About Ads/Cookie Preference center.</a>
            <a href="#" className="hover:text-white">Do Not Sell My Personal Information</a>
          </div>
        </div>

      </div>
    

    </footer>
  );
}