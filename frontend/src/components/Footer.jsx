import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Pet Adoption Platform</h3>
            <p className="text-gray-300">
              Connecting loving homes with pets in need. Together we can make a difference 
              in the lives of animals and people.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/adopt" className="text-gray-300 hover:text-white">Adopt a Pet</a></li>
              <li><a href="/report-lost" className="text-gray-300 hover:text-white">Report Lost Pet</a></li>
              <li><a href="/report-found" className="text-gray-300 hover:text-white">Report Found Pet</a></li>
              <li><a href="/lost-and-found" className="text-gray-300 hover:text-white">Lost & Found</a></li>
            </ul>
          </div>

          {/* External Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Pet Services</h3>
            <ul className="space-y-2">
              <li><a href="https://www.petsmart.com/grooming/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">Pet Grooming</a></li>
              <li><a href="https://www.chewy.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">Pet Supplies</a></li>
              <li><a href="https://www.rover.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">Pet Sitting</a></li>
              <li><a href="https://www.banfield.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">Veterinary Care</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-gray-300">
              <p>📧 krishnammudakavi@gmail.com</p>
              <p>📞 +91 8088058533</p>
              <p>📍 Shree Devi Institute of Technology, Mangalore</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-300">
            &copy; 2025 Paw's and Whiskers. All rights reserved. | 
            <span className="text-blue-400 ml-1">Adopt, don't shop! 🐾</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;