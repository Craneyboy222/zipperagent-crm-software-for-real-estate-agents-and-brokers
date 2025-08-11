import { Queue, Job } from 'bull';
import { logger } from '../utils/logger';

class QueueService {
  private queue: Queue;

  constructor() {
    this.queue = new Queue('job-queue');
    this.processJobs();
  }

  async addJob(data: any) {
    try {
      await this.queue.add(data);
    } catch (error) {
      logger.error('Error adding job to queue', error);
    }
  }

  processJobs() {
    this.queue.process(async (job: Job) => {
      try {
        logger.info('Processing job', job.data);
        // Add job processing logic here
      } catch (error) {
        logger.error('Error processing job', error);
      }
    });
  }
}

export const queueService = new QueueService();