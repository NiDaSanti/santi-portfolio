import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
});

test('leads with the software headline, then work, about, experience, contact', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/full-stack developer/i);
  const order = [...container.querySelectorAll('main > section')].map(s => s.id);
  expect(order).toEqual(['hero', 'projects', 'about', 'experience', 'contact']);
});

test('filters the smaller projects', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Personal' }));
  expect(screen.getByText('RPG Life Stat Tracker')).toBeInTheDocument();
  expect(screen.queryByText('Solar Objection Trainer')).not.toBeInTheDocument();
});

test('keeps drafts off the published site', () => {
  render(<App />);
  expect(screen.queryByText(/^Draft:/)).not.toBeInTheDocument();
  expect(screen.queryByText('Chepe Demo and Trash Haul')).not.toBeInTheDocument();
  expect(screen.getByText('Groundwork')).toBeInTheDocument();
  expect(screen.getByText('Legacy West Development')).toBeInTheDocument();
  expect(screen.getByText('Vantage Fields Solutions LLC')).toBeInTheDocument();
});

test('offers separate hiring and project contact paths', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Hiring for a role' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Need something built' })).toBeInTheDocument();
});
