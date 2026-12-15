import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders the app heading, fitness form and chat panel', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /ChatFit: Personalized Fitness Chatbot/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Enter Your Fitness Details/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Add Fitness Data/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Get Recommendations/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Chat with ChatFit/i })).toBeInTheDocument();
});
