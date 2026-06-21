import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./TourLogin";
import Register from "./TourRegister";
import Dashboard from "./Dashboard";
import FamousSites from "./FamousSites";
import Profile from "./Profile";
import ProtectedRoute from "./ProtectedRoute";
import PostTourism from "./PostTourism";
import RuralTourism from "./RuralTourism";
import TourismDetails from "./Details";
import Categories from "./Category";
import BookingPage from "./BookingPage";
import WishlistPage from "./WishlistPage";
import BookingList from "./BookingList";
import EditTourism from "./EditTourism";
import BookingSuccess from "./BookingSuccess";
import MyTourismPosts from "./MyTourismPosts";
import FamousSiteDetails from "./FamousSiteDetails";
import PostFamousSite from "./PostFamousSite";

function App() {
  return (
    <Router>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/edit-tourism/:id" element={<EditTourism />} />
        {/* <Route path="/profile" element={<Profile />} />  */}
          <Route path="/my-posts" element={<MyTourismPosts />} />
        <Route path="/register" element={<Register />} />
        <Route path="/post-tourism" element={<PostTourism />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/tourism/:id" element={<TourismDetails />} />
        <Route path="/rural" element={<RuralTourism />} /> 
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/my-bookings" element={<BookingList />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
        <Route path="/famous-site/:id"element={<FamousSiteDetails />}/>
        <Route path="/post-famous-site" element={<PostFamousSite/>}/>



        {/* Protected */}
        <Route
          path="/ruraltourism"
          element={
            <Categories/>
          }
        />

        <Route
          path="/famoussites"
          element={
            <ProtectedRoute>
              <FamousSites />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;