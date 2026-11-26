import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import AppLayout from "./components/layout/AppLayout";

// Route-based code splitting for optimal initial page load & bundle size
const HomePage = lazy(() => import("./pages/HomePage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const CreateContentPage = lazy(() => import("./pages/CreateContentPage"));
const ProcessStatusPage = lazy(() => import("./pages/ProcessStatusPage"));
const ContentResultPage = lazy(() => import("./pages/ContentResultPage"));
const ContentHistoryPage = lazy(() => import("./pages/ContentHistoryPage"));
const ContentHistoryDetailPage = lazy(() => import("./pages/ContentHistoryDetailPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

// Branded accessible fallback loading component
function PageLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[50vh] flex flex-col items-center justify-center gap-3 p-8 text-slate-500 animate-in fade-in duration-200"
    >
      <div className="size-10 rounded-full border-3 border-primary/20 border-t-primary animate-spin" />
      <span className="text-xs font-medium text-slate-500 tracking-wide">
        Memuat halaman JoToast...
      </span>
    </div>
  );
}

function App() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route element={<AppLayout />}>
          <Route path="/create" element={<CreateContentPage />} />
          <Route path="/process" element={<ProcessStatusPage />} />
          <Route path="/result" element={<ContentResultPage />} />
          <Route path="/history" element={<ContentHistoryPage />} />
          <Route path="/history/:id" element={<ContentHistoryDetailPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
