import { SQS } from 'aws-sdk';

const sqs = new SQS();

export async function sendMessage(queueUrl: string, messageBody: string) {
  const params = {
    QueueUrl: queueUrl,
    MessageBody: messageBody,
  };
  try {
    const result = await sqs.sendMessage(params).promise();
    console.log(`Message sent to queue: ${queueUrl}`, result);
  } catch (error) {
    console.error(`Failed to send message to queue: ${queueUrl}`, error);
  }
}

export async function receiveMessage(queueUrl: string) {
  const params = {
    QueueUrl: queueUrl,
    MaxNumberOfMessages: 1,
  };
  try {
    const result = await sqs.receiveMessage(params).promise();
    console.log(`Message received from queue: ${queueUrl}`, result);
    return result.Messages;
  } catch (error) {
    console.error(`Failed to receive message from queue: ${queueUrl}`, error);
    return null;
  }
}