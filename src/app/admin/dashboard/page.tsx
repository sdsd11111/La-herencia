"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';


interface Dish {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  active: boolean;
}

const Dashboard: React.FC = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);

  useEffect(() => {
    const fetchDishes = async () => {
      const response = await fetch('/api/dishes');
      const data = await response.json();
      setDishes(data);
    };

    fetchDishes();
  }, []);

  const handleAddDish = async () => {
    const newDish = { id: Date.now(), title: '', description: '', price: 0, image: '', active: true };
    const response = await fetch('/api/dishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newDish),
    });
    const data = await response.json();
    setDishes([...dishes, data]);
  };

  const handleDeleteDish = async (id: number) => {
    await fetch('/api/dishes', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setDishes(dishes.filter((dish) => dish.id !== id));
  };

  const handleInputChange = async (id: number, field: string, value: string | number | boolean) => {
    const updatedDish = dishes.find((dish) => dish.id === id);
    if (updatedDish) {
      const updatedFields = { ...updatedDish, [field]: value };
      await fetch('/api/dishes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      });
      setDishes(
        dishes.map((dish) => (dish.id === id ? { ...dish, [field]: value } : dish))
      );
    }
  };

  const handleImageUpload = async (id: number, file: File | null) => {
    if (file) {
      const dish = dishes.find((dish) => dish.id === id);
      if (dish) {
        const reader = new FileReader();
        reader.onload = async () => {
          const base64File = reader.result?.toString().split(',')[1];
          const response = await fetch('/api/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ file: base64File, title: dish.title }),
          });
          const data = await response.json();

          // Update the backend with the new image URL
          await fetch('/api/dishes', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, image: data.imagePath }),
          });

          setDishes(
            dishes.map((dish) => (dish.id === id ? { ...dish, image: data.imagePath } : dish))
          );
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleLogout = () => {
    window.location.href = '/admin';
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-400"
        >
          Cerrar Sesión
        </button>
      </div>
      <button
        onClick={handleAddDish}
        className="mb-4 bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800"
      >
        Agregar Plato
      </button>
      <button className="mt-4 bg-[#566c31] text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:scale-110 transition-transform">Pide el plato del ¡Día!</button>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dishes.map((dish) => (
          <div key={dish.id} className="p-4 border rounded-md bg-white shadow-md">
            <input
              type="text"
              placeholder="Título"
              value={dish.title}
              onChange={(e) => handleInputChange(dish.id, 'title', e.target.value)}
              className="w-full p-2 border rounded-md mb-2"
            />
            <textarea
              placeholder="Descripción"
              value={dish.description}
              onChange={(e) => handleInputChange(dish.id, 'description', e.target.value)}
              className="w-full p-2 border rounded-md mb-2"
            />
            <input
              type="number"
              placeholder="Precio"
              value={dish.price}
              onChange={(e) => handleInputChange(dish.id, 'price', parseFloat(e.target.value))}
              className="w-full p-2 border rounded-md mb-2"
            />
            <input
              type="file"
              onChange={(e) => handleImageUpload(dish.id, e.target.files?.[0] || null)}
              className="w-full p-2 border rounded-md mb-2"
            />
            {dish.image && (
              <Image
                src={dish.image}
                alt="Previsualización"
                width={800}
                height={600}
                className="w-full h-48 object-cover rounded-md mb-2"
              />
            )}
            <div className="flex space-x-4">
              <button
                onClick={() => handleInputChange(dish.id, 'active', !dish.active)}
                className={`px-4 py-2 rounded-md ${dish.active ? 'bg-green-500 hover:bg-green-400' : 'bg-gray-500 hover:bg-gray-400'} text-white`}
              >
                {dish.active ? 'Desactivar' : 'Activar'}
              </button>
              <button
                onClick={() => handleDeleteDish(dish.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-400"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;