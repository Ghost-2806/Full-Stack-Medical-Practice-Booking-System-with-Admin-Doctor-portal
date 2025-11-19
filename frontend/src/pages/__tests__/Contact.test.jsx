import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Contact from '../Contact'


test('renders Contact heading and office section', () => {
  render(
    <MemoryRouter>
      <Contact />
    </MemoryRouter>
  )
  expect(screen.getByText(/CONTACT/i)).toBeInTheDocument()
  expect(screen.getByText(/Our OFFICE/i)).toBeInTheDocument()
})
