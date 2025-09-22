import React from 'react';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#556B2F] text-white pt-10 pb-4 px-4 mt-16 rounded-t-2xl shadow-lg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Información de Contacto */}
        <div>
          <h3 className="font-playfair text-2xl mb-2">La Herencia</h3>
          <p className="font-poppins text-sm mb-1">Calle Sucre, entre Juan de Salinas y José Félix</p>
          <p className="font-poppins text-sm mb-1">Casa Mi Viejo Sucre</p>
          <p className="font-poppins text-sm">WhatsApp: <a href="https://wa.me/593997466476" className="underline hover:text-green-200">+593997466476</a></p>
        </div>
        {/* Redes Sociales */}
        <div className="flex flex-col items-center">
          <h3 className="font-playfair text-xl mb-2">Síguenos</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-green-200 text-2xl"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-green-200 text-2xl"><FaInstagram /></a>
          </div>
        </div>
        {/* Mini Menú */}
        <div className="flex flex-col items-end">
          <h3 className="font-playfair text-xl mb-2">Navegación</h3>
          <nav className="flex flex-col space-y-1 font-poppins text-sm">
            <Link href="/">Inicio</Link>
            <Link href="/menu">Menú</Link>
            <Link href="/nosotros">Nosotros</Link>
            <Link href="/galeria">Galería y Reseñas</Link>
            <Link href="/contacto">Contacto</Link>
          </nav>
        </div>
      </div>
      <div className="border-t border-green-900 mt-8 pt-4 text-center text-xs font-poppins text-green-100">
        Diseñado por @cesarreyesjaramillo.com 2025 La Herencia. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
