import { createBrowserRouter } from "react-router-dom";

import AppLayout from "@/layouts/AppLayout";
import AuthLayout from "@/layouts/AuthLayout";

import DiscoverPage from "@/pages/DiscoverPage";
import CourseDetailsPage from "@/pages/CourseDetailsPage";
import LearningPage from "@/pages/LearningPage";
import DashboardPage from "@/pages/DashboardPage";
import CreateCoursePage from "@/pages/CreateCoursePage";
import LoginPage from "@/pages/LoginPage";

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <DiscoverPage /> },
      { path: "/courses/:courseId", element: <CourseDetailsPage /> },
      { path: "/learn/:courseId", element: <LearningPage /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/create", element: <CreateCoursePage /> },
    ],
  },
]);