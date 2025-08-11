import { Review } from '../models/Review';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class ReviewService {
  async getAllReviews() {
    try {
      const reviews = await Review.findAll();
      return reviews;
    } catch (error) {
      Logger.error('Failed to retrieve reviews:', error);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async createReview(content: string, rating: number, userId: string, propertyId: string) {
    try {
      const review = await Review.create({ content, rating, userId, propertyId });
      return review;
    } catch (error) {
      Logger.error('Failed to create review:', error);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async updateReview(id: string, updates: Partial<Review>) {
    try {
      const review = await Review.findByPk(id);
      if (!review) {
        throw new ErrorHandler(404, 'Review not found');
      }
      await review.update(updates);
      return review;
    } catch (error) {
      Logger.error('Failed to update review:', error);
      throw error;
    }
  }

  async deleteReview(id: string) {
    try {
      const review = await Review.findByPk(id);
      if (!review) {
        throw new ErrorHandler(404, 'Review not found');
      }
      await review.destroy();
      return { message: 'Review deleted successfully' };
    } catch (error) {
      Logger.error('Failed to delete review:', error);
      throw error;
    }
  }
}
