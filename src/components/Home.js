import React from 'react';
import './Home.css';
import Products from "./Products";

const Home = () => {
  console.log('Home component rendered');
  return (
    <div className='home'>
      <div className='home_Container'>
        <img className='home_image' src='https://m.media-amazon.com/images/I/61lJ3xlQX2L._SX3000.jpg' alt="Amazon banner" />
        <Products />
      </div>
    </div>
  );
};

export default Home;