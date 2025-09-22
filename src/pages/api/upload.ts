import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: true,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const { file, title } = req.body;
      const formattedTitle = title.replace(/\s+/g, '-').toLowerCase();
      const uploadDir = path.join(process.cwd(), 'public/uqloads');

      // Ensure the upload directory exists
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, `${formattedTitle}.jpg`);

      // Convert base64 file to Buffer and save locally
      const buffer = Buffer.from(file, 'base64');
      fs.writeFileSync(filePath, buffer);

      const relativePath = `/uqloads/${formattedTitle}.jpg`;

      res.status(200).json({ imagePath: relativePath });
    } catch (error) {
      console.error('Error uploading file:', error);
      res.status(500).json({ error: 'Error uploading file' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}