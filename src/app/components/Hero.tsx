"use client";

import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';

interface Dish {
  id: number;
  title: string;
  description: string;
  price: number;
  image?: string;
}

const Hero: React.FC = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);

  useEffect(() => {
    const fetchDishes = async () => {
      const response = await fetch('/api/dishes');
      const data = await response.json();

      const updatedDishes = data.map((dish: Dish) => {
        const formattedTitle = dish.title.replace(/\s+/g, '-').toLowerCase();
        dish.image = `/uqloads/${formattedTitle}.jpg`;
        return dish;
      });

      setDishes(updatedDishes);
    };

    fetchDishes();
  }, []);

  const settings = {
    dots: true,
    infinite: dishes.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: dishes.length > 1,
  };

  return (
    <section
      className="relative w-full h-screen bg-cover bg-center flex flex-col justify-center items-center text-center text-white"
      style={{ backgroundImage: "url('/path-to-your-image.jpg')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center text-center">
        <h1 className="text-6xl font-extrabold mb-8 mt-16 text-shadow-lg">La Herencia</h1>
        <h2 className="text-3xl mb-8">Donde el pasado lojano se sirve en tu mesa</h2>

        <div className="w-full max-w-5xl mb-6">
          <Slider {...settings}>
            {dishes.map((dish) => (
              <div key={dish.id} className="p-4">
                <div className="bg-white text-black p-6 rounded-lg shadow-lg">
                  {dish.image && <Image src={dish.image} alt={dish.title} width={800} height={600} className="w-full h-64 object-cover rounded-lg mb-4" />}
                  <h3 className="text-2xl font-bold mb-2">{dish.title}</h3>
                  <p className="text-lg mb-2">{dish.description}</p>
                  <p className="text-xl font-bold">${dish.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        <button className="mt-4 bg-green-800 text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-green-700 transition-transform transform hover:scale-105">
          Pide el Plato del Día
        </button>
      </div>
    </section>
  );
};

export default Hero;