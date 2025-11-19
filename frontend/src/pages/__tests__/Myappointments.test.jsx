import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import Myappointments from '../Myappointments'
import React from 'react'

// Mock axios used inside component
vi.mock('axios', () => ({
  default: {
    get: vi.fn(async () => ({
      data: {
        success: true,
        appointments: [
          {
            _id: 'a1',
            cancelled: false,
            isCompleted: true,
            slotDate: '28_10_2025',
            slotTime: '10:00 am',
            docData: { name: 'Dr One', speciality: 'Neuro', address: { line1: 'L1', line2: 'L2' }, image: '' }
          },
          {
            _id: 'a2',
            cancelled: true,
            isCompleted: false,
            slotDate: '28_10_2025',
            slotTime: '11:00 am',
            docData: { name: 'Dr Two', speciality: 'Gyn', address: { line1: 'L1', line2: 'L2' }, image: '' }
          },
          {
            _id: 'a3',
            cancelled: false,
            isCompleted: false,
            slotDate: '28_10_2025',
            slotTime: '12:00 pm',
            docData: { name: 'Dr Three', speciality: 'Derm', address: { line1: 'L1', line2: 'L2' }, image: '' }
          }
        ]
      }
    })),
    post: vi.fn()
  }
}))

// Silence toasts in tests
vi.mock('react-toastify', () => ({ toast: { error: vi.fn(), success: vi.fn() } }))

function renderWithCtx(ctxOverrides = {}) {
  const ctx = {
    backendUrl: 'http://localhost:4000',
    token: 'testtoken',
    getDoctorsData: () => {},
    ...ctxOverrides,
  }

  return render(
    <AppContext.Provider value={ctx}>
      <MemoryRouter initialEntries={['/my-appointments']}>
        <Routes>
          <Route path="/my-appointments" element={<Myappointments />} />
          <Route path="/" element={<div>HomePage</div>} />
        </Routes>
      </MemoryRouter>
    </AppContext.Provider>
  )
}

test('renders Completed and Cancelled badges after fetching appointments', async () => {
  renderWithCtx()

  await waitFor(() => {
    expect(screen.getByText(/Completed/i)).toBeInTheDocument()
    expect(screen.getAllByText(/Appointment cancelled/i).length).toBeGreaterThan(0)
  })
})
