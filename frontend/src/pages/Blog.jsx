import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from "axios";

const API_BASE = "http://127.0.0.1:5000/api"; // Your backend API

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch blogs from backend
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${API_BASE}/blogs`);
      setBlogs(data.blogs || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load blogs.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Helper to get full image URL
  const getImageUrl = (imagePath) => {
    if (imagePath && imagePath.startsWith("/uploads/")) {
      return `http://127.0.0.1:5000${imagePath}`;
    }
    return imagePath || "/default-blog.png";
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Header */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-brand-blue/5 to-brand-light">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="section-label">Insights & Knowledge</span>
              <h1 className="text-4xl lg:text-6xl font-display font-bold text-brand-dark mb-6">
                Our <span className="text-gradient">Blog</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
                Stay updated with the latest trends, insights, and expert perspectives on technology,
                design, and digital innovation from the Evoltep team.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Blogs Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {loading ? (
              <p className="text-center py-12">Loading blogs...</p>
            ) : error ? (
              <p className="text-center text-red-500 py-12">{error}</p>
            ) : blogs.length === 0 ? (
              <p className="text-center py-12 text-gray-500">No blogs available yet.</p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog) => (
                  <motion.div
                    key={blog.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow"
                  >
                    <img
                      src={getImageUrl(blog.image)}
                      alt={blog.title}
                      className="w-full h-56 object-cover"
                    />
                    <div className="p-6 flex flex-col gap-3">
                      <h3 className="font-display font-bold text-lg text-brand-dark">{blog.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-3">{blog.content}</p>
                      <span className="text-gray-400 text-xs mt-2">{new Date(blog.date).toLocaleDateString()}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}