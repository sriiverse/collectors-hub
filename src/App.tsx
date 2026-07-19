import { lazy, Suspense, useEffect } from "react";
import { createBrowserRouter, RouterProvider, Navigate, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "sonner";
import { useUIStore } from "@/store/useUIStore";
import { AppShell } from "@/components/layout/AppShell";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { pageTransition } from "@/lib/motion";

// Lazy-loaded pages (code splitting)
const MarketplacePage = lazy(() => import("@/features/marketplace/MarketplacePage"));
const ProductDetailPage = lazy(() => import("@/features/marketplace/ProductDetailPage"));
const FeedPage = lazy(() => import("@/features/feed/FeedPage"));
const PostDetailPage = lazy(() => import("@/features/feed/PostDetailPage"));
const CollectionPage = lazy(() => import("@/features/collection/CollectionPage"));
const NotFoundPage = lazy(() => import("@/features/NotFoundPage"));

function PageSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

function AnimatedOutlet() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        {...pageTransition}
        className="flex-1 min-h-0"
      >
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AppShell>
        <AnimatedOutlet />
      </AppShell>
    ),
    children: [
      { index: true, element: <Navigate to="/marketplace" replace /> },
      { path: "marketplace", element: <MarketplacePage /> },
      { path: "marketplace/:id", element: <ProductDetailPage /> },
      { path: "feed", element: <FeedPage /> },
      { path: "feed/:id", element: <PostDetailPage /> },
      { path: "collection", element: <CollectionPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

function ThemeSync() {
  const { theme } = useUIStore();

  useEffect(() => {
    const root = document.documentElement;
    const isDark =
      theme === "dark" ||
      (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

    root.classList.toggle("dark", isDark);
  }, [theme]);

  return null;
}

export default function App() {
  return (
    <>
      <ThemeSync />
      <RouterProvider router={router} />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "hsl(var(--surface))",
            border: "1px solid hsl(var(--border))",
            color: "hsl(var(--foreground))",
            borderRadius: "12px",
            padding: "12px 16px",
          },
        }}
        richColors
      />
    </>
  );
}
