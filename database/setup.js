require('dotenv').config()
const { Sequelize, DataTypes } = require('sequelize')

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_STORAGE,
})

const Track = sequelize.define('Track', {
  trackId: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  songTitle: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  artistName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  albumName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  genre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  duration: {
    type: DataTypes.INTEGER,
  },
  releaseYear: {
    type: DataTypes.INTEGER,
  },
})

async function setupDatabase() {
  await sequelize.authenticate()
  await sequelize.sync({ force: true })
  await sequelize.close()
}

setupDatabase()

module.exports = { sequelize, Track }
