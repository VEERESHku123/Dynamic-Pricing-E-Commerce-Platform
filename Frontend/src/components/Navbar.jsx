import React, { useEffect, useState } from "react";
import axios from "axios";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";

const Navbar = ({ onSelectCategory }) => {
  const getInitialTheme = () => localStorage.getItem("theme") || "light-theme";
  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("signin");

  const categories = ["Laptop", "Headphone", "Mobile", "Electronics", "Toys", "Fashion"];

  useEffect(() => {
    fetchData();
    document.body.className = theme;
  }, [theme]);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:9090/api/products");
      setSearchResults(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = async (value) => {
    setInput(value);
    if (value.length >= 1) {
      setShowSearchResults(true);
      try {
        const response = await axios.get(
          `http://localhost:9090/api/products/search?keyword=${value}`
        );
        setSearchResults(response.data);
        setNoResults(response.data.length === 0);
      } catch (error) {
        console.error("Error searching:", error);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg fixed-top">
          <div className="container-fluid">
            <h2 className="brand-name me-5">E-commerce Platform</h2>
            <button
              className="navbar-toggler border-0 shadow-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link active" href="/">Home</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/add_product">Add Product</a>
                </li>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="/" role="button" data-bs-toggle="dropdown">
                    Categories
                  </a>
                  <ul className="dropdown-menu">
                    {categories.map((category) => (
                      <li key={category}>
                        <button className="dropdown-item" onClick={() => onSelectCategory(category)}>
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>

              <div className="d-flex align-items-center">
                <div className="position-relative me-3">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search"
                    value={input}
                    onChange={(e) => handleChange(e.target.value)}
                  />
                  {showSearchResults && (
                    <ul className="list-group position-absolute w-100 mt-1">
                      {searchResults.length > 0 ? (
                        searchResults.map((result) => (
                          <li key={result.id} className="list-group-item">
                            <a href={`/product/${result.id}`}>{result.name}</a>
                          </li>
                        ))
                      ) : noResults && <li className="list-group-item">No Product with such Name</li>}
                    </ul>
                  )}
                </div>

                <button 
                  className="btn border-0 shadow-none me-2" 
                  onClick={() => { 
                    setAuthMode("signin"); 
                    setShowAuthModal(true); 
                  }}
                  aria-label="Sign In"
                >
                  <i className="bi bi-person-circle fs-5"></i>
                </button>

                <button 
                  className="btn border-0 shadow-none me-2" 
                  onClick={toggleTheme}
                  aria-label="Toggle Theme"
                >
                  {theme === "dark-theme" ? 
                    <i className="bi bi-moon-fill fs-5"></i> : 
                    <i className="bi bi-sun-fill fs-5"></i>}
                </button>

                <a href="/cart" className="btn border-0 shadow-none" aria-label="Cart">
                  <i className="bi bi-cart fs-5"></i>
                </a>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {showAuthModal && (
        <div className={`modal show fade d-block ${theme}`} tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{
              backgroundColor: theme === 'dark-theme' ? '#2c2b2b' : 'white',
              color: theme === 'dark-theme' ? 'white' : 'black',
              border: theme === 'dark-theme' ? '1px solid #444' : 'none'
            }}>
              <div className="modal-header border-0">
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowAuthModal(false)}
                  style={{
                    filter: theme === 'dark-theme' ? 'invert(1)' : 'none'
                  }}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                {authMode === "signin" ? (
                  <SignInForm 
                    onClose={() => setShowAuthModal(false)} 
                    onSwitchToSignUp={() => setAuthMode("signup")}
                    theme={theme}
                  />
                ) : (
                  <SignUpForm 
                    onClose={() => setShowAuthModal(false)} 
                    onSwitchToSignIn={() => setAuthMode("signin")}
                    theme={theme}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;