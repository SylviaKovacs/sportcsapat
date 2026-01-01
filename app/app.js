// <!--
//   File: app.js
//   Author: Kovács Szilvia
//   Copyright: 2026, Kovács Szilvia
//   Group: Szoft II/E
//   Date: 2026-01-01
//   Github: SylviaKovacs
//   Licenc: MIT -->

import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import fs from 'fs'
import router from './routes/api.js'
import './models/modrels.js'
import sequelize from './database/database.js'

const app = express()

const logfile = 'access.log'
var accessLogStream = fs.createWriteStream(logfile, { flags: 'a' })
app.use(morgan('dev', { stream: accessLogStream }))
app.use(cors())
app.use(express.json())
app.use('/api', router)

sequelize.sync()
  .then(() => console.log("Database synced"))
  .catch(err => console.error("DB sync error:", err))

export default app
