import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./dashboards/AdminDashboard";
import ModeratorDashboard from "./dashboards/ModeratorDashboard";
import MemberDashboard from "./dashboards/MemberDashboard";
import HRDashboard from "./dashboards/HRDashboard";
import TreasurerDashboard from "./dashboards/TreasurerDashboard";

const DashboardPage = () => {
  const { auth, loading } = useAuth();

  if (loading) return <LoadingSpinner />;
  if (!auth?.user) return <Navigate to="/login" />;

  const { role } = auth.user;

  switch (role) {
    case "admin":
      return <AdminDashboard />;

    case "human resources":
      return <HRDashboard />;

    case "treasurer":
      return <TreasurerDashboard />;

    case "moderator":
      return <ModeratorDashboard />;

    case "member":
    default:
      return <MemberDashboard />;
  }
};

export default DashboardPage;
