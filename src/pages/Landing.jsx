import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../Components/Shared/Button/Button";
import { FaPenFancy, FaComments, FaHeart, FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import { getPosts } from "../api/postsService";
import { formatDate } from "../utils/dateUtils";

export default function Landing() {
  const navigate = useNavigate();
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [isLoadingBlogs, setIsLoadingBlogs] = useState(true);

  useEffect(() => {
    loadRecentBlogs();
  }, []);

  const loadRecentBlogs = async () => {
    try {
      setIsLoadingBlogs(true);
      const data = await getPosts();
      const blogsList = Array.isArray(data) ? data : [];
      
      const sortedBlogs = blogsList
        .sort((a, b) => {
          const dateA = new Date(a.createdDateTime || a.createdDate || 0);
          const dateB = new Date(b.createdDateTime || b.createdDate || 0);
          return dateB - dateA;
        })
        .slice(0, 3);
      
      setRecentBlogs(sortedBlogs);
    } catch (err) {
      console.error("Failed to load recent blogs:", err);
    } finally {
      setIsLoadingBlogs(false);
    }
  };

  return (
    <div className="w-full bg-white">
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-32 md:pb-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Write what you think.
              <br />
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-4 max-w-2xl mx-auto leading-relaxed">
             Simply write & publish
            </p>
            <p className="text-base md:text-lg text-gray-500 mb-10 max-w-xl mx-auto">
              Join others who are already sharing their stories.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-16">
              <Button
                variant="primary"
                onClick={() => navigate("/register")}
                className="px-6 py-3 text-base font-medium shadow-md hover:shadow-lg transition-all"
              >
                Get Started
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/login")}
                className="px-6 py-3 text-base font-medium"
              >
                Already have an account?
              </Button>
            </div>

            
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <FaPenFancy className="text-gray-400" />
                <span>Write freely</span>
              </div>
              <div className="flex items-center gap-2">
                <FaComments className="text-gray-400" />
                <span>Connect with readers</span>
              </div>
              <div className="flex items-center gap-2">
                <FaHeart className="text-gray-400" />
                <span>Share your voice</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Features Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-5">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <div className="text-center md:text-left">
            <div className="inline-block p-3 bg-gray-100 rounded-lg mb-4">
              <FaPenFancy className="text-2xl text-gray-700" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Just Write</h3>
            <p className="text-gray-600 leading-relaxed">
              Start typing. No distractions. Focus on your words, not the tool.
            </p>
          </div>

          <div className="text-center md:text-left">
            <div className="inline-block p-3 bg-gray-100 rounded-lg mb-4">
              <FaComments className="text-2xl text-gray-700" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Real Conversations</h3>
            <p className="text-gray-600 leading-relaxed">
              People actually read and comment. Build a community around your ideas.
            </p>
          </div>

          <div className="text-center md:text-left">
            <div className="inline-block p-3 bg-gray-100 rounded-lg mb-4">
              <FaHeart className="text-2xl text-gray-700" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Your Space</h3>
            <p className="text-gray-600 leading-relaxed">
              It's yours. Write what you want, when you want. No algorithms deciding who sees it.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Blogs Section */}
      {recentBlogs.length > 0 && (
        <div className="bg-gray-50 border-t border-gray-200 py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Latest Stories
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Check out what others are writing about
              </p>
            </div>

            {isLoadingBlogs ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                {recentBlogs.map((blog) => {
                  const imageUrl = blog.image ? `https://localhost:7028${blog.image}` : null;
                  const blogTitle = blog.title || "Untitled";
                  const blogDescription = blog.description || "";
                  
                  return (
                    <div
                      key={blog.id}
                      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => navigate(`/posts/${blog.id}`)}
                    >
                      {/* Blog Image */}
                      {imageUrl ? (
                        <div className="relative w-full h-48 bg-gray-200">
                          <img
                            src={imageUrl}
                            alt={blogTitle}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                          <FaPenFancy className="w-12 h-12 text-gray-400" />
                        </div>
                      )}

                      {/* Blog Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                          {blogTitle}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                          {blogDescription}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                          {blog.createdDateTime && (
                            <div className="flex items-center gap-1">
                              <FaCalendarAlt className="w-3 h-3" />
                              <span>{formatDate(blog.createdDateTime)}</span>
                            </div>
                          )}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/posts/${blog.id}`);
                          }}
                          className="text-gray-900 font-medium text-sm flex items-center gap-2 hover:text-gray-700 transition-colors"
                        >
                          Read more
                          <FaArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {recentBlogs.length > 0 && (
              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  onClick={() => navigate("/posts")}
                  className="px-6 py-3"
                >
                  View All Posts
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}