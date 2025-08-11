import fs from 'fs';
import path from 'path';

export const uploadFile = (file, destination) => {
  const targetPath = path.join(destination, file.originalname);
  fs.renameSync(file.path, targetPath);
  return targetPath;
};

export const deleteFile = (filePath) => {
  fs.unlinkSync(filePath);
};