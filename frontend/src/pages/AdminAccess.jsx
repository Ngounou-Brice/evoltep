import { useState, useEffect } from "react";
import { Mail, FileText, Home, LogOut, Edit, Trash2, Plus, Folder, Send } from "lucide-react";

export default function AdminAccess() {
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("dashboard");

  // MESSAGES/NEWSLETTER
  const [messages, setMessages] = useState([]);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [sending, setSending] = useState(false);

  // BLOGS
  const [blogs, setBlogs] = useState([]);
  const [blogForm, setBlogForm] = useState({ title: "", content: "", image: null });
  const [editingBlog, setEditingBlog] = useState(null);

  // PROJECTS
  const [projects, setProjects] = useState([]);
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    image: null,
    link: "",
  });
  const [editingProject, setEditingProject] = useState(null);

  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "Admin123";
  const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

  // ==================== AUTH ====================
  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthorized(true);
      setError("");
      fetchMessages();
      fetchBlogs();
      fetchProjects();
    } else {
      setError("Incorrect password!");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  // ==================== MESSAGES ====================
  const fetchMessages = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/newsletter/subscribers`);
      const data = await res.json();
      setMessages(data.subscribers || []);
    } catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  };

  const deleteMessage = async (email) => {
    if (!confirm(`Delete subscriber ${email}?`)) return;
    try {
      await fetch(`${API_BASE}/api/newsletter/subscribers/${email}`, {
        method: "DELETE",
      });
      setMessages(messages.filter((m) => m.email !== email));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const handleSendEmail = async () => {
    if (!emailSubject || !emailBody) {
      alert("Please provide both subject and message body.");
      return;
    }
    if (messages.length === 0) {
      alert("No subscribers to send email to.");
      return;
    }
    if (!confirm(`Send email to ${messages.length} subscriber(s)?`)) return;

    setSending(true);
    try {
      const res = await fetch(`${API_BASE}/api/newsletter/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: emailSubject,
          body: emailBody,
          recipients: messages.map((m) => m.email),
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Email sent successfully!");
        setEmailSubject("");
        setEmailBody("");
      } else {
        alert("Error: " + (data.error || "Failed to send email"));
      }
    } catch (err) {
      console.error("Send email error:", err);
      alert("Error sending email");
    } finally {
      setSending(false);
    }
  };

  // ==================== BLOGS ====================
  const fetchBlogs = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/blogs`);
      const data = await res.json();
      setBlogs(data.blogs || []);
    } catch (err) {
      console.error("Failed to fetch blogs:", err);
    }
  };

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) {
      alert("Please fill in all fields");
      return;
    }

    const formData = new FormData();
    formData.append("title", blogForm.title);
    formData.append("content", blogForm.content);
    if (blogForm.image) formData.append("image", blogForm.image);

    const url = editingBlog ? `${API_BASE}/api/blogs/${editingBlog.id}` : `${API_BASE}/api/blogs`;
    const method = editingBlog ? "PUT" : "POST";

    try {
      const res = await fetch(url, { method, body: formData });
      const data = await res.json();
      if (data.success) {
        fetchBlogs();
        setBlogForm({ title: "", content: "", image: null });
        setEditingBlog(null);
        alert(editingBlog ? "Blog updated!" : "Blog created!");
      } else {
        alert("Error: " + (data.error || "Failed to save blog"));
      }
    } catch (err) {
      console.error("Blog submit error:", err);
      alert("Error saving blog");
    }
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setBlogForm({ title: blog.title, content: blog.content, image: null });
    setTab("blogs");
  };

  const handleDeleteBlog = async (id) => {
    if (!confirm("Delete this blog?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/blogs/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        fetchBlogs();
        alert("Blog deleted!");
      }
    } catch (err) {
      console.error("Delete blog error:", err);
      alert("Error deleting blog");
    }
  };

  // ==================== PROJECTS ====================
  const fetchProjects = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/projects`);
      const data = await res.json();
      setProjects(Array.isArray(data) ? data : data.projects || []);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    }
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description) {
      alert("Please fill in all required fields");
      return;
    }

    const formData = new FormData();
    formData.append("title", projectForm.title);
    formData.append("description", projectForm.description);
    formData.append("link", projectForm.link);
    formData.append("category", "Project");
    formData.append("year", new Date().getFullYear());
    if (projectForm.image) formData.append("image", projectForm.image);

    const url = editingProject ? `${API_BASE}/api/projects/${editingProject.id}` : `${API_BASE}/api/projects`;
    const method = editingProject ? "PUT" : "POST";

    try {
      const res = await fetch(url, { method, body: formData });
      const data = await res.json();
      if (data.success) {
        fetchProjects();
        setProjectForm({ title: "", description: "", image: null, link: "" });
        setEditingProject(null);
        alert(editingProject ? "Project updated!" : "Project created!");
      } else {
        alert("Error: " + (data.error || "Failed to save project"));
      }
    } catch (err) {
      console.error("Project submit error:", err);
      alert("Error saving project");
    }
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setProjectForm({
      title: project.title,
      description: project.description,
      image: null,
      link: project.link || "",
    });
    setTab("projects");
  };

  const handleDeleteProject = async (id) => {
    if (!confirm("Delete this project?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/projects/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        fetchProjects();
        alert("Project deleted!");
      }
    } catch (err) {
      console.error("Delete project error:", err);
      alert("Error deleting project");
    }
  };

  // ==================== LOGIN SCREEN ====================
  if (!authorized) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-brand-dark to-brand-navy text-white p-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold mb-2">Admin Access</h1>
            <p className="text-gray-400">Enter your password to continue</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm shadow-lg">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full p-3 mb-4 rounded-lg text-black bg-white border-2 border-transparent focus:border-brand-blue focus:outline-none transition-colors"
              placeholder="Enter admin password"
              autoFocus
            />
            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
            <button
              onClick={handleLogin}
              className="w-full bg-brand-blue hover:bg-blue-700 transition-colors py-3 rounded-lg font-semibold mb-3"
            >
              Login
            </button>
            <p className="text-xs text-gray-400 text-center">
              Default password: <code className="text-gray-300">Admin123</code>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ADMIN PANEL ====================
  return (
    <div className="flex h-screen bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-brand-blue">Admin Panel</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setTab("dashboard")}
            className={`flex items-center w-full p-3 rounded-lg transition-colors ${
              tab === "dashboard" ? "bg-brand-blue text-white" : "text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Home className="mr-3 w-5 h-5" /> Dashboard
          </button>
          <button
            onClick={() => setTab("messages")}
            className={`flex items-center w-full p-3 rounded-lg transition-colors ${
              tab === "messages" ? "bg-brand-blue text-white" : "text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Mail className="mr-3 w-5 h-5" /> Newsletter
          </button>
          <button
            onClick={() => setTab("blogs")}
            className={`flex items-center w-full p-3 rounded-lg transition-colors ${
              tab === "blogs" ? "bg-brand-blue text-white" : "text-gray-700 hover:bg-gray-200"
            }`}
          >
            <FileText className="mr-3 w-5 h-5" /> Blogs
          </button>
          <button
            onClick={() => setTab("projects")}
            className={`flex items-center w-full p-3 rounded-lg transition-colors ${
              tab === "projects" ? "bg-brand-blue text-white" : "text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Folder className="mr-3 w-5 h-5" /> Projects
          </button>
          <button
            onClick={() => setAuthorized(false)}
            className="flex items-center w-full p-3 rounded-lg text-red-500 hover:bg-red-100 transition-colors mt-auto"
          >
            <LogOut className="mr-3 w-5 h-5" /> Logout
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto">
        
        {/* DASHBOARD TAB */}
        {tab === "dashboard" && (
          <div>
            <h1 className="text-3xl font-bold mb-6">Welcome, Admin!</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white shadow rounded-lg p-6 text-center">
                <p className="text-gray-500">Total Subscribers</p>
                <p className="text-2xl font-bold">{messages.length}</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6 text-center">
                <p className="text-gray-500">Total Blogs</p>
                <p className="text-2xl font-bold">{blogs.length}</p>
              </div>
              <div className="bg-white shadow rounded-lg p-6 text-center">
                <p className="text-gray-500">Total Projects</p>
                <p className="text-2xl font-bold">{projects.length}</p>
              </div>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="flex flex-col md:flex-row gap-4">
                <button
                  onClick={() => setTab("messages")}
                  className="flex-1 bg-brand-blue hover:bg-blue-700 text-white py-3 px-4 rounded-lg flex items-center justify-center"
                >
                  <Mail className="mr-2 w-5 h-5" /> View Newsletter
                </button>
                <button
                  onClick={() => setTab("blogs")}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-lg flex items-center justify-center"
                >
                  <FileText className="mr-2 w-5 h-5" /> Manage Blogs
                </button>
                <button
                  onClick={() => setTab("projects")}
                  className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-3 px-4 rounded-lg flex items-center justify-center"
                >
                  <Folder className="mr-2 w-5 h-5" /> Manage Projects
                </button>
              </div>
            </div>
          </div>
        )}

        {/* NEWSLETTER TAB */}
        {tab === "messages" && (
          <div>
            <h1 className="text-2xl font-semibold mb-6">Newsletter & Subscribers</h1>

            {/* SUBSCRIBERS LIST */}
            <div className="bg-white shadow rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Subscribers ({messages.length})</h2>
              {messages.length === 0 ? (
                <p className="text-gray-500">No subscribers found.</p>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {messages.map((msg, idx) => (
                    <div key={idx} className="flex items-center justify-between border-b pb-2">
                      <div>
                        <p className="font-semibold">{msg.email}</p>
                        <p className="text-gray-400 text-sm">{msg.date || "Date unknown"}</p>
                      </div>
                      <button
                        onClick={() => deleteMessage(msg.email)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SEND NEWSLETTER */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Send Newsletter</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendEmail();
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="Email Subject"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  required
                />
                <textarea
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  placeholder="Email Body"
                  className="w-full border border-gray-300 p-3 rounded-lg h-40 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  required
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="flex items-center bg-brand-blue hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
                >
                  <Send className="mr-2 w-5 h-5" /> {sending ? "Sending..." : "Send Newsletter"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* BLOGS TAB */}
        {tab === "blogs" && (
          <div>
            <h1 className="text-2xl font-semibold mb-6">Manage Blogs</h1>

            {/* ADD/EDIT BLOG FORM */}
            <div className="bg-white shadow rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">{editingBlog ? "Edit Blog" : "Create New Blog"}</h2>
              <form onSubmit={handleBlogSubmit} className="space-y-4">
                <input
                  type="text"
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  placeholder="Blog Title"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  required
                />
                <textarea
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                  placeholder="Blog Content"
                  className="w-full border border-gray-300 p-3 rounded-lg h-40 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  required
                />
                <input
                  type="file"
                  onChange={(e) => setBlogForm({ ...blogForm, image: e.target.files?.[0] || null })}
                  className="w-full border border-gray-300 p-3 rounded-lg"
                />
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex items-center bg-brand-blue hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
                  >
                    <Plus className="mr-2 w-5 h-5" /> {editingBlog ? "Update Blog" : "Create Blog"}
                  </button>
                  {editingBlog && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingBlog(null);
                        setBlogForm({ title: "", content: "", image: null });
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* BLOGS LIST */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">All Blogs ({blogs.length})</h2>
              {blogs.length === 0 ? (
                <p className="text-gray-500">No blogs yet.</p>
              ) : (
                <div className="space-y-4">
                  {blogs.map((blog) => (
                    <div key={blog.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <h3 className="font-bold text-lg mb-2">{blog.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{blog.content}</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditBlog(blog)}
                          className="flex items-center bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded transition-colors"
                        >
                          <Edit className="mr-2 w-4 h-4" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteBlog(blog.id)}
                          className="flex items-center bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors"
                        >
                          <Trash2 className="mr-2 w-4 h-4" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          <div>
            <h1 className="text-2xl font-semibold mb-6">Manage Projects</h1>

            {/* ADD/EDIT PROJECT FORM */}
            <div className="bg-white shadow rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">{editingProject ? "Edit Project" : "Create New Project"}</h2>
              <form onSubmit={handleProjectSubmit} className="space-y-4">
                <input
                  type="text"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  placeholder="Project Title"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  required
                />
                <textarea
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="Project Description"
                  className="w-full border border-gray-300 p-3 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  required
                />
                <input
                  type="url"
                  value={projectForm.link}
                  onChange={(e) => setProjectForm({ ...projectForm, link: e.target.value })}
                  placeholder="Project Link (optional)"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
                <input
                  type="file"
                  onChange={(e) => setProjectForm({ ...projectForm, image: e.target.files?.[0] || null })}
                  className="w-full border border-gray-300 p-3 rounded-lg"
                />
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex items-center bg-brand-blue hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
                  >
                    <Plus className="mr-2 w-5 h-5" /> {editingProject ? "Update Project" : "Create Project"}
                  </button>
                  {editingProject && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(null);
                        setProjectForm({ title: "", description: "", image: null, link: "" });
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* PROJECTS LIST */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">All Projects ({projects.length})</h2>
              {projects.length === 0 ? (
                <p className="text-gray-500">No projects yet.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((project) => (
                    <div key={project.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                      {project.image && (
                        <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                      )}
                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-2">{project.title}</h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 text-sm hover:underline mb-3 block"
                          >
                            Visit Project →
                          </a>
                        )}
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditProject(project)}
                            className="flex-1 flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded transition-colors text-sm"
                          >
                            <Edit className="mr-1 w-4 h-4" /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="flex-1 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors text-sm"
                          >
                            <Trash2 className="mr-1 w-4 h-4" /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}