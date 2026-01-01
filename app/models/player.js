import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Player = sequelize.define('Player', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false }
}, {
    tableName: 'players',
    timestamps: false,
    freezeTableName: true
})

export default Player
