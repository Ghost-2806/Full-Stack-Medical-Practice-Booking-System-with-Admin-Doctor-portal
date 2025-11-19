import { MongoMemoryServer } from 'mongodb-memory-server'
import mongoose from 'mongoose'
import { beforeAll, afterAll } from 'vitest'

let mongod

export async function setupMemoryMongo() {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret'
  process.env.ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@phele.com'
  process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin#123'

  try {
    mongod = await MongoMemoryServer.create({})
    const uri = mongod.getUri()
    process.env.MONGODB_URI = uri
    await mongoose.connect(`${uri}PHELE_CLINIC_TEST`)
    return
  } catch (err) {
    // Fallback to local MongoDB if memory server cannot start (e.g., network blocked)
    const localUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/'
    try {
      await mongoose.connect(`${localUri}PHELE_CLINIC_TEST`)
      return
    } catch (inner) {
      console.error('Failed to start memory Mongo and local Mongo connection:', err?.message || err, inner?.message || inner)
      throw inner || err
    }
  }
}

export async function teardownMemoryMongo() {
  try { await mongoose.connection.dropDatabase() } catch {}
  try { await mongoose.connection.close() } catch {}
  try { if (mongod) await mongod.stop() } catch {}
}

// Vitest global hooks
beforeAll(async () => {
  await setupMemoryMongo()
})

afterAll(async () => {
  await teardownMemoryMongo()
})
