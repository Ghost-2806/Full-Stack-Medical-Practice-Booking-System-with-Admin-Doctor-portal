import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Login from '../pages/Login';
import { AdminContext } from '../context/AdminContext';

describe('Admin Login Tests', () => {
  
  const mockSetAToken = vi.fn();
  const mockBackendUrl = 'http://localhost:4000';

  const mockContextValue = {
    setAToken: mockSetAToken,
    backendUrl: mockBackendUrl,
    aToken: null
  };

  const renderLogin = () => {
    return render(
      <BrowserRouter>
        <AdminContext.Provider value={mockContextValue}>
          <Login />
        </AdminContext.Provider>
      </BrowserRouter>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('✅ TEST: Should render admin login form', () => {
    renderLogin();
    console.log('✅ Admin login form rendered');
    
    expect(screen.getByText(/Admin Panel/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Password/i)).toBeInTheDocument();
  });

  it('✅ TEST: Should have email and password inputs', () => {
    renderLogin();
    console.log('✅ Admin form inputs present');
    
    const emailInput = screen.getByPlaceholderText(/Email/i);
    const passwordInput = screen.getByPlaceholderText(/Password/i);
    
    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(emailInput).toHaveAttribute('type', 'email');
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('✅ TEST: Should have login button', () => {
    renderLogin();
    console.log('✅ Admin login button present');
    
    const loginButton = screen.getByRole('button', { name: /Login/i });
    expect(loginButton).toBeInTheDocument();
  });

  it('✅ TEST: Should allow input in form fields', () => {
    renderLogin();
    console.log('✅ Admin form inputs work');
    
    const emailInput = screen.getByPlaceholderText(/Email/i);
    const passwordInput = screen.getByPlaceholderText(/Password/i);
    
    fireEvent.change(emailInput, { target: { value: 'admin@test.com' } });
    fireEvent.change(passwordInput, { target: { value: 'admin123' } });
    
    expect(emailInput.value).toBe('admin@test.com');
    expect(passwordInput.value).toBe('admin123');
  });
});
