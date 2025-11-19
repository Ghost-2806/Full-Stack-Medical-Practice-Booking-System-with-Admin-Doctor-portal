import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import Doctors from '../Doctors'

function renderWithCtx(doctors = []) {
  return render(
    <AppContext.Provider value={{ doctors }}>
      <MemoryRouter initialEntries={['/doctors']}>
        <Routes>
          <Route path="/doctors" element={<Doctors />} />
        </Routes>
      </MemoryRouter>
    </AppContext.Provider>
  )
}

test('shows availability badges based on item.available', () => {
  renderWithCtx([
    { _id: '1', name: 'Dr A', speciality: 'Chiropractor', image: '', available: true },
    { _id: '2', name: 'Dr B', speciality: 'Gynecologist', image: '', available: false },
  ])

  // Available label present
  expect(screen.getAllByText(/Available/i).length).toBeGreaterThan(0)

  // Not available label present
  expect(screen.getByText(/Not available/i)).toBeInTheDocument()
})
