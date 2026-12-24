import { Outlet } from 'react-router-dom';
import { AppBar, Footer } from '@/client/shared';

export function AuthenticatedLayout() {
  return (
    <div className="min-h-screen flex dark:bg-vscode-bg flex-col">
      <AppBar />
      <main className="flex-1 bg-slate-50 dark:bg-vscode-bg-secondary">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
