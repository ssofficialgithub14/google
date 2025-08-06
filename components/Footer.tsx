
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#171717] text-gray-400 text-sm absolute bottom-0">
      <div className="px-8 py-4 border-b border-gray-700">
        <span>United States</span>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center px-8 py-3 space-y-2 md:space-y-0">
        <div className="flex space-x-6">
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Advertising</a>
          <a href="#" className="hover:underline">Business</a>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Settings</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
