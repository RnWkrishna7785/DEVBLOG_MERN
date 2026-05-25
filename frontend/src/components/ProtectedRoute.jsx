import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {

  const { user, loading } = useAuth();
  if (loading) {

    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold text-blue-600">
          Loading...
        </h1>
      </div>
    );
  }

  if (!user) {

    return <Navigate to="/login" />;
  }
  return children;
};

export default ProtectedRoute;