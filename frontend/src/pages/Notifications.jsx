import { useEffect, useState } from "react";
import API from "../api/axios";
import { toast } from "react-toastify";
import { Bell, CheckCircle } from "lucide-react";
const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications");

      setNotifications(res.data);

    } catch (err) {

      toast.error("Failed to fetch notifications");

    } finally {

      setLoading(false);
    }
  };
  const markAsRead = async () => {

    try {

      await API.put("/notifications/read");

      setNotifications((prev) =>
        prev.map((n) => ({
          ...n,
          isRead: true,
        }))
      );

      toast.success("All notifications marked as read");

    } catch (err) {

      toast.error("Failed to update notifications");

    }
  };

  useEffect(() => {

    fetchNotifications();

  }, []);

  if (loading) {
    return (
      <div className="text-center mt-10 text-lg font-semibold">
        Loading notifications...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">

        <div className="flex items-center gap-3">

          <Bell className="text-blue-600" size={30} />

          <h1 className="text-3xl font-bold text-gray-800">
            Notifications
          </h1>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={markAsRead}
            className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-xl hover:bg-green-200 transition"
          >
            <CheckCircle size={18} />
            Mark all as read
          </button>
        )}
      </div>
      {notifications.length === 0 ? (

        <div className="bg-white shadow-lg rounded-2xl p-10 text-center">

          <Bell
            className="mx-auto text-gray-400 mb-4"
            size={50}
          />

          <h2 className="text-2xl font-semibold text-gray-700">
            No notifications yet
          </h2>

          <p className="text-gray-500 mt-2">
            Likes and comments will appear here
          </p>
        </div>

      ) : (

        <div className="space-y-4">

          {notifications.map((notification) => (

            <div
              key={notification._id}
              className={`p-5 rounded-2xl shadow-md border transition ${
                notification.isRead
                  ? "bg-white border-gray-200"
                  : "bg-blue-50 border-blue-200"
              }`}
            >

              <div className="flex justify-between items-start">

                <div>
                  <p className="font-semibold text-gray-800">

                    {notification.sender?.name || "Someone"}

                  </p>

                  <p className="text-gray-600 mt-1">

                    {notification.message}

                  </p>
                </div>
                {!notification.isRead && (
                  <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                    New
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-4">

                {new Date(
                  notification.createdAt
                ).toLocaleString()}

              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;