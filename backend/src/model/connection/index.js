import { DataTypes } from "sequelize";
import sequelize from "../../db/config.js";
import UserModel from "../user/index.js";

const ConnectionModel = sequelize.define(
  "Connection",
  {
    status: { type: DataTypes.STRING, allowNull: false },
  },
  { timestamps: false }
);


UserModel.belongsToMany(UserModel, {
  through: ConnectionModel,
  as: "senderConnections",
  foreignKey: "senderId",
});
UserModel.belongsToMany(UserModel, {
  through: ConnectionModel,
  as: "receiverConnections",
  foreignKey: "receiverId",
});

ConnectionModel.belongsTo(UserModel, { as: "sender" });
ConnectionModel.belongsTo(UserModel, { as: "receiver" });

export default ConnectionModel;
