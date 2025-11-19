import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import Home from '../Home'

vi.mock('../../components/TopDoctors', () => ({ default: () => <div data-testid="top-doctors">TopDoctors</div> }))
vi.mock('../../components/Header', () => ({ default: () => <div>Header</div> }))
vi.mock('../../components/SpecialityMenu', () => ({ default: () => <div>SpecialityMenu</div> }))
vi.mock('../../components/Banner', () => ({ default: () => <div>Banner</div> }))

function renderHome() {
  return render(
    <AppContext.Provider value={{ doctors: [] }}>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </AppContext.Provider>
  )
}

test('renders home sections and top doctors block', () => {
  renderHome()
  expect(screen.getByText(/Header/i)).toBeInTheDocument()
  expect(screen.getByText(/SpecialityMenu/i)).toBeInTheDocument()
  expect(screen.getByTestId('top-doctors')).toBeInTheDocument()
  expect(screen.getByText(/Banner/i)).toBeInTheDocument()
})
