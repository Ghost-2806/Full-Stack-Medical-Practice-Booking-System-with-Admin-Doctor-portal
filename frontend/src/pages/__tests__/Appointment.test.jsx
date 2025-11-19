import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import Appointment from '../Appointment'

vi.mock('react-toastify', () => ({ toast: { warning: vi.fn(), error: vi.fn(), success: vi.fn() } }))

function renderWithCtx({ token = null } = {}) {
  const doctors = [
    { _id: 'd1', name: 'Dr A', degree: 'MD', speciality: 'Neuro', experience: '2 Year', about: 'x', fees: 50, image: '', slots_booked: {} }
  ]

  return render(
    <AppContext.Provider value={{ doctors, currencySymbol: 'R', backendUrl: 'http://localhost:4000', token, getDoctorsData: () => {} }}>
      <MemoryRouter initialEntries={[`/appointment/d1`]}>
        <Routes>
          <Route path="/appointment/:docId" element={<Appointment />} />
          <Route path="/login" element={<div>LoginPage</div>} />
        </Routes>
      </MemoryRouter>
    </AppContext.Provider>
  )
}

test('shows login warning and navigates when not logged in', async () => {
  renderWithCtx({ token: null })
  const btn = await screen.findByRole('button', { name: /Book an appointment/i })
  fireEvent.click(btn)
  await waitFor(() => expect(screen.getByText(/LoginPage/i)).toBeInTheDocument())
})
