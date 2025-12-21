import Link from "next/link";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-orange-500">
            Rafsan<span className="text-gray-800 dark:text-white">Dish</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            Fresh & delicious food delivered to your doorstep.  
            Taste the best dishes with love and quality.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a className="hover:text-orange-500" href="#"><FiFacebook size={20} /></a>
            <a className="hover:text-orange-500" href="#"><FiInstagram size={20} /></a>
            <a className="hover:text-orange-500" href="#"><FiTwitter size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-orange-500">Home</Link></li>
            <li><Link href="/menu" className="hover:text-orange-500">Menu</Link></li>
            <li><Link href="/about" className="hover:text-orange-500">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-orange-500">Contact</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">
            Support
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/faq" className="hover:text-orange-500">FAQ</Link></li>
            <li><Link href="/privacy" className="hover:text-orange-500">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-orange-500">Terms & Conditions</Link></li>
            <li><Link href="/orders" className="hover:text-orange-500">My Orders</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FiPhone /> +880 1234-567890
            </li>
            <li className="flex items-center gap-2">
              <FiMail /> support@rafsandish.com
            </li>
            <li className="flex items-center gap-2">
              <FiMapPin /> Dhaka, Bangladesh
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>
            © {new Date().getFullYear()} RafsanDish. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0">
            Made with ❤️ for food lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
