/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";

import AppLayout from "@/layouts/AppLayout";
import AuthLayout from "@/layouts/AuthLayout";

import DiscoverPage from "@/pages/DiscoverPage";
import CourseDetailsPage from "@/pages/CourseDetailsPage";
import LearningPage from "@/pages/LearningPage";
import DashboardPage from "@/pages/DashboardPage";
import CreateCoursePage from "@/pages/CreateCoursePage";
import AnimationLibraryPage from "@/pages/AnimationLibraryPage";
import LoginPage from "@/pages/LoginPage";

const AnimationEditorPage = lazy(
  () => import("@/pages/AnimationEditorPage"),
);

const EditorLoading = () => (
  <div className="flex min-h-[400px] items-center justify-center text-sm text-muted-foreground">
    Loading Animation Studio...
  </div>
);

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [{ path: "/login", element: <LoginPage /> }],
  },
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <DiscoverPage /> },
      { path: "/courses/:courseId", element: <CourseDetailsPage /> },
      { path: "/learn/:courseId", element: <LearningPage /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/create", element: <CreateCoursePage /> },
      { path: "/animations", element: <AnimationLibraryPage /> },
      {
        path: "/animations/new",
        element: (
          <Suspense fallback={<EditorLoading />}>
            <AnimationEditorPage />
          </Suspense>
        ),
      },
      {
        path: "/animations/:animationId/edit",
        element: (
          <Suspense fallback={<EditorLoading />}>
            <AnimationEditorPage />
          </Suspense>
        ),
      },
    ],
  },
]);
