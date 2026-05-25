import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope
} from "react-icons/fa";

const Footer = () => {

  return (

    <footer className="bg-white border-t border-gray-200 mt-20">

      <div className="max-w-7xl mx-auto px-4 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          
          <div>

            <Link
              to="/"
              className="text-3xl font-bold text-blue-600"
            >
              DevBlog
            </Link>

            <p className="text-gray-600 mt-4 leading-relaxed">
              DevBlog is a modern blogging platform
              where developers and creators share
              ideas, tutorials, and experiences.
            </p>

          </div>

       
          <div>

            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Quick Links
            </h2>

            <div className="flex flex-col gap-3">

              <Link
                to="/"
                className="text-gray-600 hover:text-blue-600 transition"
              >
                Home
              </Link>

              <Link
                to="/dashboard"
                className="text-gray-600 hover:text-blue-600 transition"
              >
                Dashboard
              </Link>

              <Link
                to="/create"
                className="text-gray-600 hover:text-blue-600 transition"
              >
                Write Blog
              </Link>

              <Link
                to="/notifications"
                className="text-gray-600 hover:text-blue-600 transition"
              >
                Notifications
              </Link>

            </div>
          </div>

      
          <div>

            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Connect
            </h2>

            <div className="flex gap-4">

               <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
              >
                <FaGithub className="text-gray-700" />
              </a> 

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
              >
                <FaLinkedin className="text-gray-700" />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
              >
                <FaInstagram className="text-gray-700" />
              </a>

              <a
                href="mailto:your@email.com"
                className="bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
              >
                <FaEnvelope className="text-gray-700" />
              </a>
            </div> 

            <p className="text-gray-500 mt-5 text-sm">
              Made with ❤️ using MERN Stack
            </p>

          </div>
        </div>

     
        <div className="border-t border-gray-200 mt-10 pt-6 text-center">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} DevBlog.
            All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;