import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app without crashing', () => {
  render(<App />);
  expect(screen.getByRole('main')).toBeInTheDocument();
});

test('renders admin button', () => {
  render(<App />);
  const adminButton = screen.getByTitle('管理员面板');
  expect(adminButton).toBeInTheDocument();
});
