import { Outlet } from "react-router-dom";
import Navbar from "../../Components/Shared/Navbar/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-1 w-full">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 py-6 mt-auto bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} BlogSpace</p>
        </div>
      </footer>
    </div>
  );
}

 