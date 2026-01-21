import React from 'react';
import 'remixicon/fonts/remixicon.css';
import HeroText from './HeroText.jsx';
import Arrow from './Arrow.jsx';

const LeftContent = () => {
  return (
    <div className="h-full w-1/4 bg-white flex flex-col justify-between p-0">
      <HeroText />
      <Arrow /> 
    </div>
  );
};

export default LeftContent;
