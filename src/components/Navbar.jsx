import React from 'react'

const navbar = () => {
  return (
      <nav className='container'>
        <div className='logo'>
          <img src="/public/brand_logo.png" alt="Logo" />
        </div>

        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Location</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        <button>Login</button>
      </nav>
  );
};

export default navbar