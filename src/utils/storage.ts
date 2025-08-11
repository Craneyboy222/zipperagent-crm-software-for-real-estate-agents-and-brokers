import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export async function uploadFile(bucketName: string, key: string, body: Buffer | Uint8Array | Blob | string) {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: body,
  };
  try {
    const result = await s3.upload(params).promise();
    console.log(`File uploaded to S3: ${key}`, result);
    return result;
  } catch (error) {
    console.error(`Failed to upload file to S3: ${key}`, error);
    throw error;
  }
}

export async function getFile(bucketName: string, key: string) {
  const params = {
    Bucket: bucketName,
    Key: key,
  };
  try {
    const result = await s3.getObject(params).promise();
    console.log(`File retrieved from S3: ${key}`);
    return result.Body;
  } catch (error) {
    console.error(`Failed to retrieve file from S3: ${key}`, error);
    throw error;
  }
}