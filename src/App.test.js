// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cometchain title', () => {
    render(<App />);
    const titleElement = screen.getByText(/cometchain/i);
    expect(titleElement).toBeInTheDocument();
});
