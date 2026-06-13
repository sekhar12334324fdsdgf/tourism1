import React, { useState } from "react";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import "./header.css";

export default function Header() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  const handleSearch = () => {
    if (!search.trim()) return;

    navigate(`/rural?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="header">

      {/* LEFT - LOGO */}
      <div className="logo-section">
        <h2 className="logo">
          Trip<span>Genie</span>
        </h2>
        <p className="tagline">
          Explore • Experience • Enjoy
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="right-section">

        {/* SEARCH */}
        <div className="search-section">

          <input
            className="search-input"
            type="text"
            placeholder="Search places..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <SearchIcon
            className="search-icon"
            onClick={handleSearch}
          />

        </div>

        {/* PROFILE ICON */}
        <PermIdentityIcon
          className="profile-icon"
          onClick={() => {
            if (!user) {
              alert(
                "Please login first to access your profile."
              );

              navigate("/login");
              return;
            }

            navigate("/profile");
          }}
        />

        {/* DETAILS DROPDOWN */}
        <div
          className="tourism-wrapper"
          onClick={() => setOpen(!open)}
        >
          <b>Details</b>

          {open && (
            <div className="tourism-dropdown">

              {role === "tourist" && (
                <>
                  <p
                    onClick={() =>
                      navigate("/famoussites")
                    }
                  >
                    Famous Sites
                  </p>

                  <p
                    onClick={() =>
                      navigate("/ruraltourism")
                    }
                  >
                    Rural Tourism
                  </p>
                </>
              )}

              {role === "host" && (
                <>
                  <p
                    onClick={() =>
                      navigate("/post-tourism")
                    }
                  >
                    Post Tourism
                  </p>

                  <p
                    onClick={() =>
                      navigate("/my-posts")
                    }
                  >
                    Edit Details
                  </p>
                </>
              )}

              {!role && (
                <p
                  onClick={() =>
                    navigate("/login")
                  }
                >
                  Login First
                </p>
              )}

            </div>
          )}
        </div>

        {/* LOGOUT */}
        {user && (
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("user");

              navigate("/");
            }}
          >
            Logout
          </button>
        )}

      </div>
    </div>
  );
}