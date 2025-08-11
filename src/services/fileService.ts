import { S3 } from 'aws-sdk';
import { logger } from '../utils/logger';
import fs from 'fs';

const s3 = new S3();

class FileService {
  async uploadFile(filePath: string, bucketName: string, key: string) {
    try {
      const fileContent = fs.readFileSync(filePath);
      const params = {
        Bucket: bucketName,
        Key: key,
        Body: fileContent
      };
      await s3.upload(params).promise();
      logger.info('File uploaded successfully');
    } catch (error) {
      logger.error('Error uploading file', error);
      throw error;
    }
  }
}

export const fileService = new FileService();