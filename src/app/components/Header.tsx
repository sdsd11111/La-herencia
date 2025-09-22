import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-opacity-70 backdrop-blur-md bg-olive-700 text-white shadow-md z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo and Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-full"></div>
          <span className="text-xl font-bold">La Herencia</span>
        </div>

        {/* Navigation Links */}
        <nav>
          <ul className="flex space-x-6">
            <li><a href="#inicio" className="hover:underline">Inicio</a></li>
            <li><a href="#menu" className="hover:underline">Menú</a></li>
            <li><a href="#nosotros" className="hover:underline">Nosotros</a></li>
            <li><a href="#galeria" className="hover:underline">Galería y Reseñas</a></li>
            <li><a href="#contacto" className="hover:underline">Contacto</a></li>
          </ul>
        </nav>

        {/* Reservation Button */}
        <button className="bg-white text-olive-700 font-semibold px-4 py-2 rounded-md shadow-md hover:bg-olive-600 hover:text-white">
          Reserva ¡Aquí!
        </button>
      </div>
    </header>
  );
};

export default Header;