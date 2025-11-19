import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import Login from '../Login'

function renderLogin(ctx = {}) {
  return render(
    <AppContext.Provider value={{ backendUrl: 'http://localhost:4000', token: false, setToken: () => {}, ...ctx }}>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </AppContext.Provider>
  )
}

test('renders Login by default, toggles to Create Account', () => {
  renderLogin()
  // default shows Login button
  expect(screen.getByRole('button', { name: /^Login$/i })).toBeInTheDocument()
  // toggle to signup
  fireEvent.click(screen.getByText(/click here/i))
  expect(screen.getByRole('button', { name: /Create Account/i })).toBeInTheDocument()
})
