import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../components/layouts/RootLayout";
import DashboardLayout from "../components/layouts/DashboardLayout";
import Login from "../pages/Login";
import Contact from "../pages/Contact";
import Register from "../pages/Register";
import StudentDashboard from "../pages/StudentDashboard";
import MyCourses from "../pages/MyCourses";
import Results from "../pages/Results";
import Payments from "../pages/Payments";
import Profile from "../pages/Profile";
import Certificates from "../pages/Certificates";
import Teachers from "../pages/Teachers";
import Courses from "../pages/Courses";
import CourseDetail from "../pages/CourseDetail";
import Blog from "../pages/Blog";
import BlogPost from "../pages/BlogPost";
import Home from "../pages/Home";
import ProtectedRoute from "./protected.route";
import AuthLayout from "../components/layouts/AuthLayout";

const routes = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        element: <RootLayout />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: "/courses",
            element: <Courses />,
          },
          {
            path: "/courses/:slug",
            element: <CourseDetail />,
          },
          {
            path: "/teachers",
            element: <Teachers />,
          },
          {
            path: "/blog",
            element: <Blog />,
          },
          {
            path: "/blog/:slug",
            element: <BlogPost />,
          },
          {
            path: "/contact",
            element: <Contact />,
          },
        ],
      },
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <StudentDashboard />,
          },
          {
            path: "courses",
            element: <MyCourses />,
          },
          {
            path: "results",
            element: <Results />,
          },
          {
            path: "payments",
            element: <Payments />,
          },
          {
            path: "profile",
            element: <Profile />,
          },
          {
            path: "certificates",
            element: <Certificates />,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    element: (
      <ProtectedRoute>
        <Login />
      </ProtectedRoute>
    ),
  },
  {
    path: "/register",
    element: (
      <ProtectedRoute>
        <Register />,
      </ProtectedRoute>
    ),
  },
]);
export default routes;
