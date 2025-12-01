import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Owner = sequelize.define('owner', {
    name: { type: DataTypes.STRING,  allowNull: false  }
})

export default Owner
