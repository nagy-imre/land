import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Land = sequelize.define('land', {
    name: { type: DataTypes.STRING,  allowNull: false  }
})

export default Land
