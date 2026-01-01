import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Team = sequelize.define('Team', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false }
}, {
    tableName: 'teams',
    timestamps: false,
    freezeTableName: true
})

export default Team
