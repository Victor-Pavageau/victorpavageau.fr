import { Lottie } from 'lottie-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FiUser } from 'react-icons/fi';
import { IoGitBranchOutline, IoHomeOutline, IoNewspaperOutline } from 'react-icons/io5';
import { NavLink } from 'react-router-dom';
import { ThemeContextValue } from '../helpers/ThemeHelper';
import { useTheme } from '../hooks/useTheme';
import { goToPath } from '../services';
import { NavbarItem } from '../types';
import LanguageSelector from './LanguageSelector';
import ThemeToggle from './ThemeToggle';

const navbarItems: NavbarItem[] = [
  { path: '/', icon: IoHomeOutline, text: 'header.navbar.home' },
  { path: '/about', icon: FiUser, text: 'header.navbar.about' },
  { path: '/projects', icon: IoGitBranchOutline, text: 'header.navbar.projects' },
  { path: '/articles', icon: IoNewspaperOutline, text: 'header.navbar.articles' },
];

function itemClassName(isActive: boolean): string {
  return isActive ? 'text-primary font-bold' : 'text-text hover:text-primary';
}

function Navbar(): React.JSX.Element {
  const {t} = useTranslation();
  const { theme }: ThemeContextValue = useTheme();

  return (
    <>
      <header className='fixed inset-x-0 top-0 z-30 bg-bg'>
        <div className='mx-auto select-none flex h-14 max-w-5xl items-center justify-between px-4 md:grid md:h-16 md:grid-cols-[1fr_auto_1fr] md:px-8'>
          <NavLink to={goToPath('/')} end className='shrink-0 md:justify-self-start'>
            <Lottie src={`./assets/animated_logo_${theme}.json`} className='h-6 w-auto md:h-8' autoplay />
          </NavLink>

          <nav className='hidden items-center gap-8 md:flex'>
            {navbarItems.map((item: NavbarItem) => (
              <NavLink
                key={item.path}
                to={goToPath(item.path)}
                end
                className={({ isActive }) => `text-base no-underline font-medium ${itemClassName(isActive)}`}
              >
                {t(item.text)}
              </NavLink>
            ))}
          </nav>

          <div className='justify-self-end align-middle flex'>
            <ThemeToggle />
            <LanguageSelector />
          </div>
        </div>
      </header>

      <nav
        className='fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 mx-auto flex w-3/4 items-center justify-evenly rounded-3xl bg-surface px-3 py-3 text-xs md:hidden'>
        {navbarItems.map((item: NavbarItem) => (
          <NavLink
            key={item.path}
            to={goToPath(item.path)}
            end
            className={({ isActive }) => `flex flex-col no-underline items-center gap-1 ${itemClassName(isActive)}`}
          >
            <item.icon className='text-2xl' />
            <span>{t(item.text)}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Navbar;
