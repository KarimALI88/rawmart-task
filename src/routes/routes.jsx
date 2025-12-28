import { lazy } from "react";

const Home = lazy(() => import("@/pages/Home"));
const ProtectedRoute = lazy(() => import("@/components/ProtectedRoute"));
const Login = lazy(() => import("@/pages/Login"));
const Registeration = lazy(() => import("@/pages/Registeration"));
const ViewTasks = lazy(() => import("@/pages/ViewTasks"));

const routes = [
  { path: "/", element: <Home /> },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/registeration",
    element: <Registeration />,
  },
  {
    path: "/view-tasks",
    element: (
      <ProtectedRoute>
        <ViewTasks />
      </ProtectedRoute>
    ),
  },
];

export default routes;
