import request from 'supertest'
import bcrypt from 'bcrypt'
import { createApp } from './testApp.js'
import doctorModel from '../models/doctorModel.js'

const app = createApp()

function makeSlot(daysFromNow = 1, time = '10:00 am') {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  const day = d.getDate()
  const month = d.getMonth() + 1
  const year = d.getFullYear()
  const slotDate = `${day}_${month}_${year}`
  return { slotDate, slotTime: time }
}

async function seedDoctor(overrides = {}) {
  const password = await bcrypt.hash('Passw0rd#', 10)
  const doc = await doctorModel.create({
    name: 'Dr Neg',
    email: `docneg+${Math.random().toString(36).slice(2)}@test.com`,
    password,
    image: 'x',
    speciality: 'Neuro',
    degree: 'MD',
    experience: '2 Year',
    about: 'About',
    available: true,
    fees: 100,
    slots_booked: {},
    address: { line1: 'L1', line2: 'L2' },
    date: Date.now(),
    ...overrides,
  })
  return doc
}

describe('Integration negatives', () => {
  test('rejects booking when doctor is unavailable', async () => {
    const doc = await seedDoctor({ available: false })

    // Register user and get token
    const reg = await request(app)
      .post('/api/user/register')
      .send({ name: 'Bob', email: `bob+${Math.random().toString(36).slice(2)}@ex.com`, password: 'Passw0rd#' })
    expect(reg.body.success).toBe(true)
    const token = reg.body.token

    const { slotDate, slotTime } = makeSlot(1, '10:00 am')
    const book = await request(app)
      .post('/api/user/book-appointment')
      .set('token', token)
      .send({ docId: String(doc._id), slotDate, slotTime })

    expect(book.body.success).toBe(false)
    expect(book.body.message).toBe('Doctor Not Available')

    const freshDoc = await doctorModel.findById(doc._id)
    const daySlots = freshDoc.slots_booked[slotDate]
    expect(daySlots).toBeUndefined()
  })

  test('rejects booking the same slot twice', async () => {
    const doc = await seedDoctor({ available: true })

    // Register user and get token
    const reg = await request(app)
      .post('/api/user/register')
      .send({ name: 'Eve', email: `eve+${Math.random().toString(36).slice(2)}@ex.com`, password: 'Passw0rd#' })
    expect(reg.body.success).toBe(true)
    const token = reg.body.token

    const { slotDate, slotTime } = makeSlot(2, '11:00 am')

    const first = await request(app)
      .post('/api/user/book-appointment')
      .set('token', token)
      .send({ docId: String(doc._id), slotDate, slotTime })
    expect(first.body.success).toBe(true)

    const second = await request(app)
      .post('/api/user/book-appointment')
      .set('token', token)
      .send({ docId: String(doc._id), slotDate, slotTime })

    expect(second.body.success).toBe(false)
    expect(second.body.message).toBe('Slot Not Available')

    const freshDoc = await doctorModel.findById(doc._id)
    const daySlots = freshDoc.slots_booked[slotDate] || []
    const occurrences = daySlots.filter(t => t === slotTime).length
    expect(occurrences).toBe(1)
  })

  test('protected routes without tokens are rejected (user and doctor)', async () => {
    // User list appointments without token
    const userList = await request(app)
      .get('/api/user/list-appointments')
    expect(userList.body.success).toBe(false)
    expect(userList.body.message).toMatch(/Not authorized/i)

    // Doctor list appointments without dtoken
    const docList = await request(app)
      .get('/api/doctor/appointments')
    expect(docList.body.success).toBe(false)
    expect(docList.body.message).toMatch(/Not Authorized/i)
  })
})
