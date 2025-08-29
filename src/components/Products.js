import React from 'react';
import './Products.css';
import Product from './Product';

const Products = () => {
  return (
    <>
      <div className="products_row">
      <Product 
      id="12001" 
      title='SAMSUNG 27" Essential S3 (S36GD) Series FHD 1800R Curved Computer Monitor, 100Hz, Game Mode, Advanced Eye Comfort, HDMI and D-sub Ports, LS27D366GANXZA, 2024'
      image='https://m.media-amazon.com/images/I/61Qazt1iWcL._AC_SX466_.jpg'
      rating={5}
      price={179.99}
      />
      <Product id="12002" 
      title='SteelSeries Apex 3 TKL RGB Gaming Keyboard – Tenkeyless Compact Form Factor - 8-Zone RGB Illumination – IP32 Water & Dust Resistant – Whisper Quiet Gaming Switch – Gaming Grade Anti-Ghosting,Black'
      image='https://m.media-amazon.com/images/I/71UnL+fUeWL._AC_SX466_.jpg'
      rating={4}
      price={34.99}
      />
    </div>
    <div className="products_row">
    <Product id="12003" 
      title='GTPLAYER Gaming Chair, Computer Chair with Footrest and Lumbar Support, Height Adjustable Game Chair with 360°-Swivel Seat and Headrest and for Office or Gaming (White)'
      image='https://m.media-amazon.com/images/I/61f24Up7UdL._AC_SX679_.jpg'
      rating={4}
      price={187.99}
      />
      <Product id="12004" 
      title='ASUS TUF A15 Gaming Laptop: 15.6" Full HD 144Hz Display, GeForce RTX 3050, AMD Ryzen 7 7435HS, 8GB DDR5 RAM, 512GB PCIe SSD, Wi-Fi 6, Windows 11'
      image='https://m.media-amazon.com/images/I/71TKMMyLCAL._AC_SX466_.jpg'
      rating={3}
      price={644.00}
      />
      <Product id="12005" 
      title='Bowflex SelectTech 552 Adjustable Dumbbells'
      image='https://m.media-amazon.com/images/I/61jau6tusOL._AC_SX679_.jpg'
      rating={4}
      price={379.99}
      />
    </div>
    <div className="products_row">
    <Product id="12006" 
      title='JBL PartyBox Club 120 - Portable Party Speaker with Foldable Handle, Powerful JBL Pro Sound, Futuristic lightshow, Up to 12 Hours of Play time, Splash Proof, Dual Mic & Guitar Inputs (Black)'
      image='https://m.media-amazon.com/images/I/71WbvaRp9PL._AC_SX466_.jpg'
      rating={5}
      price={399.95}
      />
    </div>
    </>
  );
};

export default Products;