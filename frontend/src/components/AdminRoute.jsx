import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }) => {

  const { user, loading } = useAuth();

  if (loading) {

    return (
      <div className="text-center mt-10 text-2xl font-bold">
        Loading...
      </div>
    );
  }

  if (!user) {

    return <Navigate to="/login" />;
  }

  if (user.role !== "admin") {

    return <Navigate to="/" />;
  }

  // ✅ Admin
  return children;
};

export default AdminRoute;