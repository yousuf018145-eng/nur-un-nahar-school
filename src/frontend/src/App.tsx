import { Skeleton } from "@/components/ui/skeleton";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import Layout from "./components/Layout";
import { LanguageProvider } from "./contexts/LanguageContext";

// Lazy-loaded public pages
const HomePage = lazy(() => import("./pages/HomePage"));
const StudentsPage = lazy(() => import("./pages/StudentsPage"));
const TeachersPage = lazy(() => import("./pages/TeachersPage"));
const NoticesPage = lazy(() => import("./pages/NoticesPage"));
const ArticlesPage = lazy(() => import("./pages/ArticlesPage"));
const ArticleDetailPage = lazy(() => import("./pages/ArticleDetailPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const StaffPage = lazy(() => import("./pages/StaffPage"));
const AdmissionFormPage = lazy(() => import("./pages/AdmissionFormPage"));

// Lazy-loaded auth pages
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignUpPage = lazy(() => import("./pages/SignUpPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const ResetPasswordPage = lazy(() => import("./pages/ResetPasswordPage"));

function PageLoader() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-4">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}

// ─── Routes ─────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute();

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <HomePage />
      </Suspense>
    </Layout>
  ),
});

const studentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/students",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <StudentsPage />
      </Suspense>
    </Layout>
  ),
});

const teachersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/teachers",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <TeachersPage />
      </Suspense>
    </Layout>
  ),
});

const noticesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notices",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <NoticesPage />
      </Suspense>
    </Layout>
  ),
});

const articlesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/articles",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <ArticlesPage />
      </Suspense>
    </Layout>
  ),
});

const articleDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/articles/$id",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <ArticleDetailPage />
      </Suspense>
    </Layout>
  ),
});

const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <GalleryPage />
      </Suspense>
    </Layout>
  ),
});

const faqRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faq",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <FaqPage />
      </Suspense>
    </Layout>
  ),
});

const staffRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/staff",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <StaffPage />
      </Suspense>
    </Layout>
  ),
});

const admissionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admission",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <AdmissionFormPage />
      </Suspense>
    </Layout>
  ),
});

// ─── Auth routes ─────────────────────────────────────────────────────────────

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    </Layout>
  ),
});

const signUpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <SignUpPage />
      </Suspense>
    </Layout>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <ProfilePage />
      </Suspense>
    </Layout>
  ),
});

const resetPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reset-password",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <ResetPasswordPage />
      </Suspense>
    </Layout>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  studentsRoute,
  teachersRoute,
  noticesRoute,
  articlesRoute,
  articleDetailRoute,
  galleryRoute,
  faqRoute,
  staffRoute,
  admissionRoute,
  loginRoute,
  signUpRoute,
  profileRoute,
  resetPasswordRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  );
}
