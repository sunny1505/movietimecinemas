import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";
import { Link } from "react-router-dom";


export default function Footer() {
  return (
    <footer className="bg-[#2b6aa0] text-white pt-10 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Company Info */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Our Company</h3>

          <p className="text-sm leading-6">
            Movie Time Cinemas Pvt Ltd <br />
            1st Floor, Kamal Cinemas Building <br />
            Safdarjung Enclave, New Delhi- 110029
          </p>

          <div className="flex items-center gap-2 mt-3 text-sm">
            <MdEmail />
            info@movietimecinemas.in
          </div>

          <div className="flex items-center gap-2 mt-2 text-sm">
            <MdPhone />
            8894287293
          </div>

          <div className="flex gap-4 mt-4 text-xl">
            <FaFacebookF className="cursor-pointer hover:text-gray-300"/>
            <FaInstagram className="cursor-pointer hover:text-gray-300"/>
          </div>
        </div>

        {/* Our Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Our Link</h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:underline cursor-pointer">
              <Link to="/about-us">
                About us
              </Link>
            </li>
              

            
              <li className="hover:underline cursor-pointer">
               <Link to="/FAQ">
                 FAQ's
                </Link> 
              </li>
            
              

          </ul>
        </div>

        {/* Other Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Other Link</h3>

          <ul className="space-y-2 text-sm">
          <li className="hover:underline cursor-pointer">
                <Link to="/Careers">
                    Careers
                </Link>
              </li> 
             

            <li className="hover:underline cursor-pointer">
              <Link to="/contact-us">
                Contact Us
              </Link>
            </li>

          <li className="hover:underline cursor-pointer">
            <Link to="/privacy-policy">
              Privacy Policy
            </Link>
          </li>
          </ul>
        </div>

        {/* App Download */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Download Our App</h3>

          <div className="space-y-3">

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="w-40 cursor-pointer"
            />
          <img
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            alt="App Store"
            className="w-40 cursor-pointer"
          />

        </div>

        </div>

      </div>
    </footer>
  );
}
