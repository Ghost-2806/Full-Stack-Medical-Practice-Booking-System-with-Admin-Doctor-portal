import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import Myprofile from '../Myprofile'

function renderWithCtx(overrides = {}) {
  const ctx = {
    userData: {
      name: 'Alice',
      email: 'alice@example.com',
      phone: '123',
      address: { line1: 'L1', line2: 'L2' },
      gender: 'Female',
      dob: '2000-01-01',
      image: null,
    },
    setUserData: vi.fn(),
    token: 't',
    backendUrl: 'http://localhost:4000',
    loadUserProfileData: vi.fn(),
    ...overrides,
  }

  return render(
    <AppContext.Provider value={ctx}>
      <MemoryRouter>
        <Myprofile />
      </MemoryRouter>
    </AppContext.Provider>
  )
}

test('can toggle Edit and edit phone input', () => {
  const setUserData = vi.fn()
  renderWithCtx({ setUserData })

  // Click Edit button to enable editing
  fireEvent.click(screen.getByText(/Edit/i))

  const inputs = screen.getAllByRole('textbox')
  const phoneInput = inputs[1]
  fireEvent.change(phoneInput, { target: { value: '555' } })

  expect(setUserData).toHaveBeenCalled()
})
