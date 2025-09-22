"use client";

import React, { useEffect, useState } from 'react';

interface Dish {
  title: string;
  description: string;
  price: number;
}

const Hero: React.FC = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [currentDishIndex, setCurrentDishIndex] = useState(0);
  const [currentDate, setCurrentDate] = useState<string>("");

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const response = await fetch('/api/dishes');
        const data = await response.json();
        setDishes(data);
      } catch (error) {
        console.error("Error fetching dishes:", error);
      }
    };

    fetchDishes();

    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('es-ES', options));
  }, []);

  const getBackgroundImage = (title: string) => {
    const formattedTitle = title.replace(/\s+/g, '-').toLowerCase();
    return `/uqloads/${formattedTitle}.jpg`;
  };

  const handleNextDish = () => {
    setCurrentDishIndex((prevIndex) => (prevIndex + 1) % dishes.length);
  };

  const handlePreviousDish = () => {
    setCurrentDishIndex((prevIndex) => (prevIndex - 1 + dishes.length) % dishes.length);
  };

  const currentDish = dishes[currentDishIndex];

  return (
    <section
      className="relative w-full h-screen bg-cover bg-center flex flex-col justify-center items-center text-center text-white"
      style={{
        backgroundImage: currentDish ? `url(${getBackgroundImage(currentDish.title)})` : undefined,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backgroundBlendMode: 'overlay',
      }}
    >
      <div className="absolute bottom-4 right-4 text-lg font-medium text-gray-300">
        Menu del día <span className="font-bold">{currentDate}</span>
      </div>
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
        <h1 className="text-6xl font-extrabold mb-4 mt-16 font-playfair" style={{ textShadow: '1px 1px 4px rgba(0, 0, 0, 0.7)', WebkitTextStroke: '0.5px black' }}>La Herencia</h1>
        <h2 className="text-3xl mb-8 font-playfair" style={{ textShadow: '1px 1px 4px rgba(0, 0, 0, 0.7)', WebkitTextStroke: '0.5px black' }}>Plato del día</h2>

        {currentDish && (
          <div className="relative text-white p-6 rounded-lg max-w-md">
            <button
              onClick={handlePreviousDish}
              className="absolute left-[-50px] top-1/2 transform -translate-y-1/2 bg-black text-white px-3 py-2 rounded-full shadow-lg hover:scale-110 hover:opacity-80 transition-transform"
            >
              ◀
            </button>
            <div className="px-4">
              <h3
                className="text-2xl font-bold mb-2 font-playfair"
                style={{
                  backdropFilter: 'blur(10px) brightness(1.2)',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  padding: '4px',
                  borderRadius: '4px',
                }}
              >
                {currentDish.title}
              </h3>
              <p
                className="text-lg mb-4 font-poppins"
                style={{
                  backdropFilter: 'blur(10px) brightness(1.2)',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  padding: '4px',
                  borderRadius: '4px',
                }}
              >
                {currentDish.description}
              </p>
              <p
                className="text-xl font-bold mb-4 font-poppins"
                style={{
                  backdropFilter: 'blur(10px) brightness(1.2)',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  padding: '4px',
                  borderRadius: '4px',
                }}
              >
                ${currentDish.price.toFixed(2)}
              </p>
              <button className="mt-4 bg-black text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:scale-110 transition-transform">
                Pide el plato del ¡Día!
              </button>
            </div>
            <button
              onClick={handleNextDish}
              className="absolute right-[-50px] top-1/2 transform -translate-y-1/2 bg-black text-white px-3 py-2 rounded-full shadow-lg hover:scale-110 hover:opacity-80 transition-transform"
            >
              ▶
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;