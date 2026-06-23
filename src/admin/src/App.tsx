import { useState, useEffect } from "react";
import {
  RouterProvider,
  createRouter,
  createRoute,
  createRootRoute,
  Outlet,
} from "@tanstack/react-router";
import { AdminLayout } from "@/components/AdminLayout";
import { AdminLogin } from "@/components/AdminLogin";
import { isAuthenticated } from "@/services/auth";
import DashboardPage from "@/pages/DashboardPage";
import UsersPage from "@/pages/UsersPage";
import StudentsAdminPage from "@/pages/StudentsAdminPage";
import TeachersAdminPage from "@/pages/TeachersAdminPage";
import NoticesAdminPage from "@/pages/NoticesAdminPage";
import ArticlesAdminPage from "@/pages/ArticlesAdminPage";
import GalleryAdminPage from "@/pages/GalleryAdminPage";
import FaqAdminPage from "@/pages/FaqAdminPage";
import SliderAdminPage from "@/pages/SliderAdminPage";
import StaffAdminPage from "@/pages/StaffAdminPage";
import AttendanceStudentsPage from "@/pages/AttendanceStudentsPage";
import AttendanceTeachersPage from "@/pages/AttendanceTeachersPage";
import AttendanceStaffPage from "@/pages/AttendanceStaffPage";
import FeesPage from "@/pages/FeesPage";
import SalariesPage from "@/pages/SalariesPage";
import DonationsPage from "@/pages/DonationsPage";
import IncomePage from "@/pages/IncomePage";
import ExpensePage from "@/pages/ExpensePage";
import AnnualPage from "@/pages/AnnualPage";
import ExamsPage from "@/pages/ExamsPage";
import ExamResultsPage from "@/pages/ExamResultsPage";
import AdmitCardsPage from "@/pages/AdmitCardsPage";
import SeatPlansPage from "@/pages/SeatPlansPage";
import AdmissionsPage from "@/pages/AdmissionsPage";
import IDCardsStudentsPage from "@/pages/IDCardsStudentsPage";
import IDCardsTeachersPage from "@/pages/IDCardsTeachersPage";
import IDCardsStaffPage from "@/pages/IDCardsStaffPage";

// ─── Route tree ───────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({ component: Outlet });

const routes = [
  createRoute({ getParentRoute: () => rootRoute, path: "/", component: DashboardPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/students", component: StudentsAdminPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/teachers", component: TeachersAdminPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/staff", component: StaffAdminPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/notices", component: NoticesAdminPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/articles", component: ArticlesAdminPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/gallery", component: GalleryAdminPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/faq", component: FaqAdminPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/slider", component: SliderAdminPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/attendance/students", component: AttendanceStudentsPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/attendance/teachers", component: AttendanceTeachersPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/attendance/staff", component: AttendanceStaffPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/accounts/fees", component: FeesPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/accounts/salaries", component: SalariesPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/accounts/donations", component: DonationsPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/accounts/income", component: IncomePage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/accounts/expense", component: ExpensePage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/accounts/annual", component: AnnualPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/exams", component: ExamsPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/exams/results", component: ExamResultsPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/exams/admit-cards", component: AdmitCardsPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/exams/seat-plans", component: SeatPlansPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/admissions", component: AdmissionsPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/id-cards/students", component: IDCardsStudentsPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/id-cards/teachers", component: IDCardsTeachersPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/id-cards/staff", component: IDCardsStaffPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/users", component: UsersPage }),
];

const routeTree = rootRoute.addChildren(routes);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ─── App shell with II auth guard ─────────────────────────────────────────────

export default function App() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    isAuthenticated().then(setAuthed).catch(() => setAuthed(false));
  }, []);

  if (authed === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />;
  }

  return (
    <AdminLayout>
      <RouterProvider router={router} />
    </AdminLayout>
  );
}
