import { useState } from "react";

import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
  LogOut,
  PenSquare,
  Bell,
  User,
  Menu,
  X
} from "lucide-react";

import { useEffect } from "react";
import API from "../api/axios";

const Navbar = () => {

  const { user, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      fetchUnreadCount();
    }
  }, [user]);

  const fetchUnreadCount = async () => {
    try {
      const res = await API.get("/notifications/unread/count");
      setUnreadCount(res.data.unreadCount);
    } catch (err) {
      console.error("Failed to fetch unread count");
    }
  };

  return (

    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">


        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          DevBlog
        </Link>

        <div className="hidden md:flex items-center gap-6">

          <Link
            to="/"
            className="text-gray-600 hover:text-blue-600 font-medium"
          >
            Home
          </Link>

          {user ? (

            <>


              <Link
                to="/dashboard"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Dashboard
              </Link>


              {user?.role === "admin" && (
                <Link
                  to="/admin"
                  className="text-red-600 hover:text-red-700 font-semibold"
                >
                  Admin
                </Link>
              )}

  
        
              <Link
                to="/create"
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
              >
                <PenSquare size={20} />
                <span>Write</span>
              </Link>

      
              <Link
                to="/notifications"
                className="relative text-gray-600 hover:text-blue-600"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></span>
                )}
              </Link>

             

               <Link
  to="/profile"
  className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full hover:bg-gray-200 transition"
>
  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold uppercase">
  {user?.name?.charAt(0)}
</div>

  <span className="text-sm font-semibold text-gray-700">
    {user.name}
  </span>
</Link>
             

              <button
                onClick={logout}
                className="flex items-center gap-1 bg-red-50 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-100 transition"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>

            </>

          ) : (

            <>

              <Link
                to="/login"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </Link>

            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {menuOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </div>

      {menuOpen && (

        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-5 space-y-5">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block text-gray-700 hover:text-blue-600 font-medium"
          >
            Home
          </Link>

          {user ? (

            <>

              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Dashboard
              </Link>

              {user?.role === "admin" && (
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="block text-red-600 hover:text-red-700 font-semibold"
                >
                  Admin
                </Link>
              )}

              <Link
                to="/create"
                onClick={() => setMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Write Blog
              </Link>

              <Link
                to="/notifications"
                onClick={() => setMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Notifications
              </Link>

             <Link
  to="/profile"
  onClick={() => setMenuOpen(false)}
  className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-xl hover:bg-gray-200 transition"
>

  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold uppercase">
    {user?.name?.charAt(0)}
  </div>

  <span className="font-semibold text-gray-700">
    {user.name}
  </span>

</Link>
              <button
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="w-full flex justify-center items-center gap-2 bg-red-50 text-red-600 py-3 rounded-xl hover:bg-red-100 transition"
              >
                <LogOut size={18} />
                Logout
              </button>

            </>

          ) : (

            <>

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="block bg-blue-600 text-white text-center py-3 rounded-xl hover:bg-blue-700 transition"
              >
                Register
              </Link>

            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;