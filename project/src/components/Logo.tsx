import React from 'react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
}

const Logo: React.FC<LogoProps> = ({ size = 'medium' }) => {
  const sizes = {
    small: 'text-2xl',
    medium: 'text-3xl',
    large: 'text-4xl',
  };

  return (
    <div className="flex items-center justify-center">
      <h1 className={`font-bold ${sizes[size]} bg-gradient-to-r from-secondary-900 to-black bg-clip-text text-transparent`}>
        MakeEnglishPro.in
      </h1>
    </div>
  );
};

export default Logo;