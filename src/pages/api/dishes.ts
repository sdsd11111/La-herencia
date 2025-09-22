import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data/dishes.json');

const readDishesFromFile = (): any[] => {
  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, JSON.stringify([]));
  }
  const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
  return JSON.parse(fileContent);
};

const writeDishesToFile = (dishes: any[]) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(dishes, null, 2));
};

const getAbsoluteUrl = (req: NextApiRequest, relativePath: string) => {
  const protocol = req.headers['x-forwarded-proto'] || 'http';
  const host = req.headers.host;
  return `${protocol}://${host}${relativePath}`;
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  let dishes = readDishesFromFile();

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
    writeDishesToFile(dishes);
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
    writeDishesToFile(dishes);
    res.status(200).json({ message: 'Dish updated' });
  } else if (req.method === 'DELETE') {
    const { id } = req.body;
    dishes = dishes.filter((dish) => dish.id !== id);
    writeDishesToFile(dishes);
    res.status(200).json({ message: 'Dish deleted' });
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}