import { Toaster as SonnerToaster } from 'sonner';
import { useUIStore } from '@/store/useUIStore';

export function AppToaster() {
  const { theme } = useUIStore();
  const isDark = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  return (
    <SonnerToaster
      theme={isDark ? 'dark' : 'light'}
      position="bottom-right"
      richColors
      closeButton
      toastOptions={{
        duration: 4000,
        classNames: {
          toast: '!rounded-2xl !shadow-floating !border',
          title: '!font-semibold !text-sm',
          description: '!text-xs !opacity-70',
          closeButton: '!rounded-lg',
        },
      }}
    />
  );
}