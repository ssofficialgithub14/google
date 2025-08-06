
import React from 'react';

interface LogoProps {
  isHomePage: boolean;
}

const Logo: React.FC<LogoProps> = ({ isHomePage }) => {
  const sizeClass = isHomePage ? 'text-8xl md:text-9xl' : 'text-3xl';
  return (
    <h1 className={`font-sans font-normal ${sizeClass} text-center`}>
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </h1>
  );
};

export default Logo;
