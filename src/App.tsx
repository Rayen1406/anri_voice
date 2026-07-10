import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { RootLayout } from "@/layouts/RootLayout";
import { AdminLayout } from "@/layouts/AdminLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { LoadingSpinner } from "@/components/LoadingSpinner";

const Home = lazy(() => import("@/pages/Home"));
const FeedbackPage = lazy(() => import("@/pages/Feedback"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Terms = lazy(() => import("@/pages/Terms"));
const ThankYou = lazy(() => import("@/pages/ThankYou"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const AdminLogin = lazy(() => import("@/pages/admin/Login"));
const AdminDashboard = lazy(() => import("@/pages/admin/Dashboard"));

function Page({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<LoadingSpinner fullscreen label="Loading…" />}>
      {children}
    </Suspense>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Page><Home /></Page> },
      { path: "/feedback", element: <Page><FeedbackPage /></Page> },
      { path: "/gallery", element: <Page><Gallery /></Page> },
      { path: "/terms", element: <Page><Terms /></Page> },
      { path: "/thank-you", element: <Page><ThankYou /></Page> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <Page>
              <AdminDashboard />
            </Page>
          </ProtectedRoute>
        ),
      },
      { path: "login", element: <Page><AdminLogin /></Page> },
    ],
  },
  { path: "*", element: <Page><NotFound /></Page> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
