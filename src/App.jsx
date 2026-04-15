import { Routes, Route } from "react-router";
import Register from "./auth/Register";
import Login from "./auth/Login";
import ActivitiesPage from "./activities/ActivitiesPage";
import RoutineDetailPage from "./routines/RoutineDetailPage.jsx";
import RoutinePage from "./routines/RoutinePage.jsx";
import Error404 from "./Error404.jsx";
import Layout from "./layout/Layout.jsx";
import MembersOnlyPage from "./MembersOnlyPage.jsx";
import ProtectedComponent from "./ProtectedComponent.jsx";
/**
 * Fitness Trackr is a platform where fitness enthusiasts can share their workouts and
 * discover new routines. Anyone can browse the site and make an account, and users with an
 * account will be able to upload and manage their own activities.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/routines" element={<RoutinePage />} />
        <Route path="/routines/:id" element={<RoutineDetailPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route index element={<ActivitiesPage />} />
        <Route path="*" element={<Error404 />} />
        <Route element={<ProtectedComponent />}>
          <Route path="/members" element={<MembersOnlyPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
