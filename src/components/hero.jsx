import React from 'react';

const Hero = () => {
  return (
    <main className='hero container'>
      <div className="hero-content">
        <h1>Just Bcoz You Deserve better </h1>
        <p>
          Step into style and comfort with our latest footwear collection. Designed to turn heads and built to move with you .
        </p>

        <div className='hero-btn'>
          <button>Shop Now</button>
          <button className='secondary-btn'>Category</button>
        </div>

        <div className='shopping'>
          <p>Also available on</p>
          <div className="brand-icons">
            <img src="/amazon.png" alt="amazon"  />
            <img src="/flipkart.png" alt="flipkart" />
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img src="/hero-image.png" alt="hero-img" className='main-img' />
      </div>
    </main>
  );
};

export default Hero;
