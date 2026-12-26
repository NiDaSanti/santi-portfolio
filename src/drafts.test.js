import { render, screen, within } from '@testing-library/react';
import App from './App';

// Show drafts, as `npm start` does.
jest.mock('./utils/drafts', () => ({ visible: items => items }));

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
});

const cardFor = name => {
  const heading = screen.getByRole('heading', { level: 3, name });
  return heading.closest('article, li');
};

test('entries without a link render no link', () => {
  render(<App />);
  ['Groundwork', 'Buildertrend Entry Helper', 'Production Meeting Bot', 'Lead Intake Form', 'WordPress Hosting Migration']
    .forEach(name => expect(within(cardFor(name)).queryByRole('link')).not.toBeInTheDocument());
});

test('entries with a link point to the right site', () => {
  render(<App />);
  expect(within(cardFor('Dream a Build')).getByRole('link')).toHaveAttribute('href', 'https://www.dreamabuild.com');
  expect(within(cardFor('Chosen Few Outreach Ministries')).getByRole('link')).toHaveAttribute('href', 'https://chosenfewoutreachministries.com');
});

test('never displays placeholder text or an empty story field', () => {
  const { container } = render(<App />);
  expect(container).not.toHaveTextContent('[CONFIRM]');
  expect(within(cardFor('Dream a Build')).queryByText('Key decision')).not.toBeInTheDocument();
});
