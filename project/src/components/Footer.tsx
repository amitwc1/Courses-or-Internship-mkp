import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-6 text-center text-gray-500 text-sm">
      <p>© {currentYear} MakeEnglishPro. All rights reserved.</p>
    </footer>
  );
};

export default Footer;