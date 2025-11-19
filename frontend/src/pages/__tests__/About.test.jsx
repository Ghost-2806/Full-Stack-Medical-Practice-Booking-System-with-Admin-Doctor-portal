import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import About from '../About'


test('renders About headings', () => {
  render(
    <MemoryRouter>
      <About />
    </MemoryRouter>
  )
  expect(screen.getByText(/ABOUT/i)).toBeInTheDocument()
  expect(screen.getByText(/WHY/i)).toBeInTheDocument()
  expect(screen.getByText(/CHOOSE US/i)).toBeInTheDocument()
})
