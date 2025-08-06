// db.js

import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // For NeonDB self-signed certs
  }
})

export default db

// This file connects to PostgreSQL using NeonDB and uses SSL.
// It exports a db object you can use to make queries anywhere.