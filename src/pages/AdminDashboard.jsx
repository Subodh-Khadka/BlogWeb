import { useState, useEffect } from "react";
import { FaUsers, FaFileAlt, FaComments, FaBlog, FaComment, FaUser } from "react-icons/fa";
import { getDashboardStats } from "../api/adminService";
import { getPosts } from "../api/postsService";
import { apiGet } from "../api/apiClient";
import { API_ENDPOINTS } from "../utils/constants";
import useNotification from "../hooks/useNotification";
import { formatDate } from "../utils/dateUtils";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBlogs: 0,
    totalComments: 0,
  });
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [recentComments, setRecentComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingBlogs, setIsLoadingBlogs] = useState(true);
  const [isLoadingComments, setIsLoadingComments] = useState(true);
  const [error, setError] = useState(null);
  const { showError } = useNotification();

  useEffect(() => {
    loadDashboardStats();
    loadRecentBlogs();
    loadRecentComments();
  }, []);

  const loadDashboardStats = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error("Failed to load dashboard stats:", err);
      setError(err.message || "Failed to load dashboard statistics");
      showError(err.message || "Failed to load dashboard statistics");
    } finally {
      setIsLoading(false);
    }
  };

  const loadRecentBlogs = async () => {
    setIsLoadingBlogs(true);
    try {
      const data = await getPosts();
      const blogsList = Array.isArray(data) ? data : [];
      
      const sortedBlogs = blogsList
        .sort((a, b) => {
          const dateA = new Date(a.createdDateTime || a.createdDate || 0);
          const dateB = new Date(b.createdDateTime || b.createdDate || 0);
          return dateB - dateA;
        })
        .slice(0, 5);
      
      setRecentBlogs(sortedBlogs);
    } catch (err) {
      console.error("Failed to load recent blogs:", err);
    } finally {
      setIsLoadingBlogs(false);
    }
  };

  const loadRecentComments = async () => {
    setIsLoadingComments(true);
    try {
      const data = await apiGet(API_ENDPOINTS.COMMENTS, null, true);
      const commentsList = Array.isArray(data) ? data : [];
      
      const sortedComments = commentsList
        .sort((a, b) => {
          const dateA = new Date(a.createdDate || 0);
          const dateB = new Date(b.createdDate || 0);
          return dateB - dateA;
        })
        .slice(0, 5);
      
      setRecentComments(sortedComments);
    } catch (err) {
      console.error("Failed to load recent comments:", err);
    } finally {
      setIsLoadingComments(false);
    }
  };

  const statsCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: FaUsers,
      color: "bg-blue-500",
    },
    {
      title: "Total Posts",
      value: stats.totalBlogs,
      icon: FaFileAlt,
      color: "bg-green-500",
    },
    {
      title: "Total Comments",
      value: stats.totalComments,
      icon: FaComments,
      color: "bg-purple-500",
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to the admin panel</p>
        </div>
        <div className="flex justify-center items-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard statistics...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to the admin panel</p>
        </div>
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <div className="flex">
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
              <button
                onClick={loadDashboardStats}
                className="mt-2 text-sm text-red-600 hover:text-red-800 underline"
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to the admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div
                  className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white`}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Blogs */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Blogs</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {isLoadingBlogs ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              </div>
            ) : recentBlogs.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No recent blogs to display
              </p>
            ) : (
              recentBlogs.map((blog) => {
                const blogTitle = blog.title || "Untitled";
                const blogDescription = blog.description || "No description";
                
                return (
                  <div
                    key={blog.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-gray-100 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center border-2 border-white">
                      <FaBlog className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 mb-1 truncate">
                        {blogTitle}
                      </p>
                      <p className="text-sm text-gray-700 mb-1 line-clamp-2">
                        {blogDescription}
                      </p>
                      <p className="text-xs text-gray-500">
                        {blog.createdDateTime || blog.createdDate 
                          ? formatDate(blog.createdDateTime || blog.createdDate) 
                          : "Unknown date"}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent Comments */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Comments</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {isLoadingComments ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              </div>
            ) : recentComments.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No recent comments to display
              </p>
            ) : (
              recentComments.map((comment) => {
                const userName = comment.userName || "Anonymous";
                const userInitial = userName.charAt(0).toUpperCase();
                const commentContent = comment.content || "No content";
                const blogTitle = comment.blogTitle || "Unknown Blog";
                
                return (
                  <div
                    key={comment.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-gray-100 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white">
                      <FaComment className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-gray-700">{userInitial}</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {userName}
                        </p>
                      </div>
                      <p className="text-sm text-gray-700 mb-1 line-clamp-2">
                        {commentContent}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>on {blogTitle}</span>
                        <span>•</span>
                        <span>{comment.createdDate ? formatDate(comment.createdDate) : "Unknown date"}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

