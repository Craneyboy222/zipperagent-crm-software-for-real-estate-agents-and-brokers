import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

class AuditLog extends Model {
  public id!: number;
  public userId!: number;
  public action!: string;
  public entity!: string;
  public entityId!: number;
  public changes!: string;

  public readonly createdAt!: Date;
}

AuditLog.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    action: {
      type: DataTypes.STRING(128),
      allowNull: false,
    },
    entity: {
      type: DataTypes.STRING(128),
      allowNull: false,
    },
    entityId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    changes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'audit_logs',
    sequelize,
    timestamps: false,
  }
);

export default AuditLog;