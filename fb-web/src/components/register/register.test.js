import React from 'react';
import { render, fireEvent, waitFor, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Register from './Register';

test('password validation error is displayed for "qqwwee11"', async () => {
  render(
    <Router>
      <Register doesUserExist={() => false} getUsersNum={() => 0} addUser={() => {}} />
    </Router>
  );

  const passwordInput = screen.getByPlaceholderText('Password');
  const registerButton = screen.getByRole('button', { name: /Register/i });

  fireEvent.change(passwordInput, { target: { value: 'qqwwee11' } });
  fireEvent.blur(passwordInput);

  fireEvent.click(registerButton);

  await waitFor(() => {
    expect(screen.getByText('Password must have an uppercase letter and a number')).toBeInTheDocument();
  });
});

test('password validation error is displayed for "Qqwwee"', async () => {
  render(
    <Router>
      <Register doesUserExist={() => false} getUsersNum={() => 0} addUser={() => {}} />
    </Router>
  );

  const passwordInput = screen.getByPlaceholderText('Password');
  const registerButton = screen.getByRole('button', { name: /Register/i });

  fireEvent.change(passwordInput, { target: { value: 'Qqwwee' } });
  fireEvent.blur(passwordInput);

  fireEvent.click(registerButton);

  await waitFor(() => {
    expect(screen.getByText('Password must have an uppercase letter and a number')).toBeInTheDocument();
  });
});

test('password validation error is not displayed for "Qqwwee11"', async () => {
  render(
    <Router>
      <Register doesUserExist={() => false} getUsersNum={() => 0} addUser={() => {}} />
    </Router>
  );

  const passwordInput = screen.getByPlaceholderText('Password');
  const registerButton = screen.getByRole('button', { name: /Register/i });

  fireEvent.change(passwordInput, { target: { value: 'Qqwwee11' } });
  fireEvent.blur(passwordInput);

  fireEvent.click(registerButton);

  await waitFor(() => {
    expect(screen.queryByText('Password must have an uppercase letter and a number')).toBeNull();
  });
});

test('renders Register component with form elements', async () => {
  render(
    <Router>
      <Register doesUserExist={() => false} getUsersNum={() => 0} addUser={() => {}} />
    </Router>
  );

  await waitFor(() => {
    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Confirm Password')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Display Name')).toBeInTheDocument();
    expect(screen.getByText('Profile Picture:', { selector: 'label' })).toBeInTheDocument();
    expect(screen.getByText('Select File', { selector: 'label' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Register/i })).toBeInTheDocument();
  });
});


test('displays error popup on form submission with errors"', async () => {
  render(
    <Router>
      <Register doesUserExist={() => false} getUsersNum={() => 0} addUser={() => {}} />
    </Router>
  );

  const registerButton = screen.getByRole('button', { name: /Register/i });

  fireEvent.click(registerButton);

  await waitFor(() => {
    expect(screen.getByText('Error!')).toBeInTheDocument();
  });
});

