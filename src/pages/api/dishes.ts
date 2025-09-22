import { NextApiRequest, NextApiResponse } from 'next';

// Mock database for demonstration purposes
let dishes = [
  { id: 1, title: 'Plato 1', description: 'Descripción del plato 1', price: 10, image: '' },
  { id: 2, title: 'Plato 2', description: 'Descripción del plato 2', price: 12, image: '' },
  { id: 3, title: 'Plato 3', description: 'Descripción del plato 3', price: 15, image: '' },
];

const getAbsoluteUrl = (req: NextApiRequest, relativePath: string) => {
  const protocol = req.headers['x-forwarded-proto'] || 'http';
  const host = req.headers.host;
  return `${protocol}://${host}${relativePath}`;
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const updatedDishes = dishes.map((dish) => {
      if (dish.image && !dish.image.startsWith('http')) {
        dish.image = getAbsoluteUrl(req, dish.image);
      }
      return dish;
    });
    res.status(200).json(updatedDishes);
  } else if (req.method === 'POST') {
    const newDish = { id: Date.now(), ...req.body };
    dishes.push(newDish);
    res.status(201).json(newDish);
  } else if (req.method === 'PUT') {
    const { id, ...updatedDish } = req.body;
    dishes = dishes.map((dish) => {
      if (dish.id === id) {
        const updatedImage = updatedDish.image && !updatedDish.image.startsWith('http')
          ? getAbsoluteUrl(req, updatedDish.image)
          : updatedDish.image;
        return { ...dish, ...updatedDish, image: updatedImage };
      }
      return dish;
    });
    res.status(200).json({ message: 'Dish updated' });
  } else if (req.method === 'DELETE') {
    const { id } = req.body;
    dishes = dishes.filter((dish) => dish.id !== id);
    res.status(200).json({ message: 'Dish deleted' });
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}