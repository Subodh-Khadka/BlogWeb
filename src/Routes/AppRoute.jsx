import { Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PostsPage from "../pages/PostsPage";
import PostDetailPage from "../pages/PostDetailPage";
import MyPostsPage from "../pages/MyPostsPage";
import Profile from "../pages/Profile";
import AdminDashboard from "../pages/AdminDashboard";
import AdminUsersPage from "../pages/AdminUsersPage";
import AdminBlogsPage from "../pages/AdminBlogsPage";
import AdminCommentsPage from "../pages/AdminCommentsPage";
import AdminProfile from "../pages/AdminProfile";
import MainLayout from "./Layout/MainLayout";
import AdminLayout from "./Layout/AdminLayout";

export default function AppRoute() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        <Route path="/my-posts" element={<MyPostsPage />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
      
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/admin/blogs" element={<AdminBlogsPage />} />
        <Route path="/admin/comments" element={<AdminCommentsPage />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
      </Route>
    </Routes>
  );
}

