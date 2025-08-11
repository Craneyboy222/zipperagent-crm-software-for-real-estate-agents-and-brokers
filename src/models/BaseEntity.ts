import { Model, DataTypes } from 'sequelize';

class BaseEntity extends Model {
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// This base entity can be extended by other models to include common fields such as createdAt and updatedAt.
export default BaseEntity;