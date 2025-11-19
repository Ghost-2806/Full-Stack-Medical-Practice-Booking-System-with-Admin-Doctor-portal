import request from 'supertest'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { createApp } from './testApp.js'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'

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
    name: 'Dr Test',
    email: `doc+${Math.random().toString(36).slice(2)}@test.com`,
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

describe('Integration: user ↔ doctor ↔ appointment', () => {
  test('register, book, list, cancel flow integrates models and middleware', async () => {
    const doc = await seedDoctor()
    // Register user
    const reg = await request(app)
      .post('/api/user/register')
      .send({ name: 'Alice', email: 'alice@example.com', password: 'Passw0rd#' })
    expect(reg.body.success).toBe(true)
    const token = reg.body.token

    // Book appointment
    const { slotDate, slotTime } = makeSlot(1, '10:00 am')
    const book = await request(app)
      .post('/api/user/book-appointment')
      .set('token', token)
      .send({ docId: String(doc._id), slotDate, slotTime })
    expect(book.body.success).toBe(true)

    // List appointments
    const list = await request(app)
      .get('/api/user/list-appointments')
      .set('token', token)
    expect(list.body.success).toBe(true)
    expect(Array.isArray(list.body.appointments)).toBe(true)
    expect(list.body.appointments.length).toBe(1)

    const appointmentId = list.body.appointments[0]._id

    // Cancel appointment
    const cancel = await request(app)
      .post('/api/user/cancel-appointment')
      .set('token', token)
      .send({ appointmentId })
    expect(cancel.body.success).toBe(true)

    // Verify doctor slot released
    const freshDoc = await doctorModel.findById(doc._id)
    const daySlots = freshDoc.slots_booked[slotDate] || []
    expect(daySlots.includes(slotTime)).toBe(false)
  })

  test('doctor protected routes: list and complete appointment', async () => {
    // Seed a doc and a booked appointment
    const doc = await seedDoctor()
    const token = jwt.sign({ id: String(doc._id) }, process.env.JWT_SECRET)

    // Create appointment directly to focus on doctor flows
    const { slotDate, slotTime } = makeSlot(2, '11:00 am')
    const appt = await appointmentModel.create({
      userId: 'u1',
      docId: String(doc._id),
      slotDate, slotTime,
      userData: { name: 'Alice' },
      docData: { name: doc.name, fees: doc.fees, speciality: doc.speciality, address: doc.address, image: doc.image },
      amount: 100,
      date: Date.now(),
      cancelled: false,
      isCompleted: false,
    })

    // Doctor lists appointments
    const list = await request(app)
      .get('/api/doctor/appointments')
      .set('dtoken', token)
    expect(list.body.success).toBe(true)
    expect(list.body.appointments.length).toBeGreaterThanOrEqual(1)

    // Doctor completes appointment
    const complete = await request(app)
      .post('/api/doctor/complete-appointment')
      .set('dtoken', token)
      .send({ appointmentId: String(appt._id) })
    expect(complete.body.success).toBe(true)

    const check = await appointmentModel.findById(appt._id)
    expect(check.isCompleted).toBe(true)
  })
})
