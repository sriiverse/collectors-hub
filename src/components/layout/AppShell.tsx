import { type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { CommandPalette } from './CommandPalette';
import { FloatingActionButton } from '@/components/shared/FloatingActionButton';
import { AppToaster } from '@/components/shared/AppToaster';
import { useUIStore } from '@/store/useUIStore';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { sidebarCollapsed } = useUIStore();
  return (
    <div className='flex h-screen w-full overflow-hidden bg-[hsl(var(--background))]'>
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className='flex flex-col flex-1 min-w-0 overflow-hidden'>
        {/* Top Navbar */}
        <Navbar />

        {/* Page content */}
        <main className='flex-1 overflow-y-auto overflow-x-hidden' id='main-scroll'>
          <div className='min-h-full pb-24 lg:pb-8'>
            {children}
          </div>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav />

      {/* Command Palette */}
      <CommandPalette />

      {/* FAB */}
      <FloatingActionButton />

      {/* Toast notifications */}
      <AppToaster />
    </div>
  );
}