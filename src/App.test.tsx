import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

// WebGL rendering is checked in a browser, outside jsdom.
jest.mock('./components/MyCanvas', () => () => <div>Room scene</div>);

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = '';
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockReturnValue({ matches: false }),
  });
});

afterEach(() => {
  localStorage.clear();
  document.documentElement.className = '';
});

test('renders the room and toggles between light and dark themes', () => {
  render(<App />);
  expect(screen.getByText('Room scene')).toBeInTheDocument();
  expect(screen.getByText('FLOATING ROOMS')).toBeInTheDocument();
  expect(document.documentElement).toHaveClass('light');
  fireEvent.click(screen.getByRole('checkbox'));
  expect(document.documentElement).toHaveClass('dark');
  expect(document.documentElement).not.toHaveClass('light');
  fireEvent.click(screen.getByRole('checkbox'));
  expect(document.documentElement).toHaveClass('light');
  expect(document.documentElement).not.toHaveClass('dark');
});
