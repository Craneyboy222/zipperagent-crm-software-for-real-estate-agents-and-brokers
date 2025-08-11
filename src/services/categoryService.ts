import { Campaign } from '../models/Campaign';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class CategoryService {
  async getAllCampaigns() {
    try {
      const campaigns = await Campaign.findAll();
      return campaigns;
    } catch (error) {
      Logger.error('Failed to retrieve campaigns:', error);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async createCampaign(name: string, type: string, status: string, userId: string) {
    try {
      const campaign = await Campaign.create({ name, type, status, userId });
      return campaign;
    } catch (error) {
      Logger.error('Failed to create campaign:', error);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async updateCampaign(id: string, updates: Partial<Campaign>) {
    try {
      const campaign = await Campaign.findByPk(id);
      if (!campaign) {
        throw new ErrorHandler(404, 'Campaign not found');
      }
      await campaign.update(updates);
      return campaign;
    } catch (error) {
      Logger.error('Failed to update campaign:', error);
      throw error;
    }
  }

  async deleteCampaign(id: string) {
    try {
      const campaign = await Campaign.findByPk(id);
      if (!campaign) {
        throw new ErrorHandler(404, 'Campaign not found');
      }
      await campaign.destroy();
      return { message: 'Campaign deleted successfully' };
    } catch (error) {
      Logger.error('Failed to delete campaign:', error);
      throw error;
    }
  }
}
