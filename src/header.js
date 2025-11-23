import React from 'react';

const Header = () => {
  return (
    <header className='headerStyle'>
       <ul className='ulStyle'>
        <a href='#'><li className='aStyle'>Home</li></a>
        <a href='#'><li className='aStyle'>About</li></a>
        <a href='#'><li className='aStyle'>Contact</li>  </a>
        <a href='#'><li className='aStyle'>Services</li></a>
        
      </ul>
    </header>
  );
} 
export default Header;