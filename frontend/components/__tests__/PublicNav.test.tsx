import { render, screen, fireEvent } from '@testing-library/react';
import { PublicNav } from '../PublicNav';

jest.mock('next/navigation', () => ({ usePathname: () => '/discover' }));
jest.mock('@/context/AuthContext', () => ({ useAuth: () => ({ user: null }) }));
jest.mock('@/components/WalletMenu', () => ({ WalletMenu: () => <div /> }));
jest.mock('@/components/ThemeToggle', () => ({ ThemeToggle: () => <div /> }));
jest.mock('@/components/TestnetBadge', () => ({ TestnetBadge: () => <div /> }));

describe('PublicNav', () => {
  it('hides the drawer until the toggle is pressed and lists every link', () => {
    render(<PublicNav />);
    const toggle = screen.getByRole('button', { name: /toggle navigation menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('public-nav-drawer')).toBeNull();

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const drawer = document.getElementById('public-nav-drawer')!;
    for (const name of ['Features', 'How it Works', 'Discover', 'Leaderboard']) {
      expect(drawer.querySelector(`a`) && Array.from(drawer.querySelectorAll('a')).some((a) => a.textContent === name)).toBe(true);
    }
  });

  it('closes on Escape and returns focus to the toggle', () => {
    render(<PublicNav />);
    const toggle = screen.getByRole('button', { name: /toggle navigation menu/i });
    fireEvent.click(toggle);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.getElementById('public-nav-drawer')).toBeNull();
    expect(toggle).toHaveFocus();
  });
});
