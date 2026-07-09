import { cloudinary } from '../../../config/cloudinary.js';
import { env } from '../../../config/env.js';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export const uploadToCloudinary = async (file, folder = 'estatehub/properties') => {
  if (!env.cloudinary.apiKey || !env.cloudinary.cloudName) {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    let ext = '.jpg';
    if (file.mimetype) {
      if (file.mimetype === 'image/png') ext = '.png';
      else if (file.mimetype === 'image/gif') ext = '.gif';
      else if (file.mimetype === 'image/webp') ext = '.webp';
    }

    const filename = `${crypto.randomBytes(16).toString('hex')}${ext}`;
    const filepath = path.join(uploadDir, filename);
    fs.writeFileSync(filepath, file.buffer);

    const host = `http://localhost:${env.port}`;
    return `${host}/uploads/${filename}`;
  }

  const base64 = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;

  const result = await cloudinary.uploader.upload(base64, {
    folder,
    resource_type: 'image',
    quality: 'auto',
    fetch_format: 'auto',
  });

  return result.secure_url;
};
