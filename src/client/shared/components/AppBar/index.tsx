import { useState } from 'react';
import { Bars3Icon, MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import { useApplicationContext } from '@/client/shared/context/ApplicationContext';
import { BrandMark } from '@/client/shared/components/BrandMark';
import { useAuthorization } from '../../hooks/useAuthorization';

export function AppBar() {
  const [open, setOpen] = useState(false);
  const { isDark, toggleDarkMode } = useApplicationContext();
  const { isAuthenticated } = useAuthorization();

  return (
    <header className="w-full bg-white dark:bg-vscode-bg border-b border-gray-200 dark:border-vscode-border shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-3 text-gray-900 dark:text-vscode-text">
          <BrandMark className="h-9 w-9 shrink-0" />
          <div className="leading-tight">
            <div className="text-xl font-semibold">ChoreMate</div>
            <div className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Shared task control
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <nav className="hidden gap-6 text-sm font-medium text-gray-600 dark:text-vscode-text md:flex">
            <a
              href="#"
              className="transition-colors hover:text-vscode-blue dark:hover:text-vscode-blue"
            >
              {isAuthenticated ? 'Log Out' : 'Login'}
            </a>
          </nav>
          <button
            onClick={toggleDarkMode}
            className="rounded p-2 hover:bg-gray-100 dark:hover:bg-vscode-border transition-colors"
          >
            {isDark ? (
              <SunIcon className="h-5 w-5 text-vscode-text" />
            ) : (
              <MoonIcon className="h-5 w-5 text-gray-900" />
            )}
          </button>
          <button
            className="rounded p-2 hover:bg-gray-100 dark:hover:bg-vscode-border transition-colors md:hidden"
            onClick={() => setOpen(!open)}
          >
            <Bars3Icon className="h-5 w-5 text-gray-900 dark:text-vscode-text" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-2 bg-gray-50 dark:bg-vscode-bg-secondary px-4 py-3 text-gray-700 dark:text-vscode-text md:hidden border-t border-gray-200 dark:border-vscode-border">
          <a
            href="#"
            className="py-2 hover:text-vscode-blue dark:hover:text-vscode-blue transition-colors"
          >
            Login
          </a>
        </nav>
      )}
    </header>
  );
}
