import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import RequireAuth from "./components/requireAuth";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Outlet } from "react-router";
import NewPost from "./pages/NewPost";
import Explore from "./pages/Explore";
import ViewPost from "./pages/ViewPost";

const ProtectedLayout = () => (
  <RequireAuth>
    <div className="flex h-screen">
      <Navbar />
      <div className="border-l-1 border-r-1 border-gray-500 flex-1 bg-black text-white">
        <Outlet /> {/* This renders Home, etc. */}
      </div>
      <Profile />
    </div>
  </RequireAuth>
);


createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/new-post" element={<NewPost/>} />
        <Route path="/posts/:id" element={<ViewPost/>} />
      </Route>``

    </Routes>
  </BrowserRouter>,
);
