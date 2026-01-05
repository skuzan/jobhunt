import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./router/AppRouter', () => () => <div>Router</div>);

test('renders app router', () => {
  render(<App />);
  expect(screen.getByText(/router/i)).toBeInTheDocument();
});
