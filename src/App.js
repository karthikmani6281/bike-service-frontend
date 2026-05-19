import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import AddCustomer from "./pages/AddCustomer";
import AddBike from "./pages/AddBike";
import AddServiceRequest from "./pages/AddServiceRequest";
import ViewCustomers from "./pages/ViewCustomers";
import ViewBikes from "./pages/ViewBikes";
import ViewServiceRequests from "./pages/ViewServiceRequests";
import { useEffect, useState } from "react";
import LoadingScreen from "./pages/LoadingScreen";

function App() {
  const [loading, setLoading] = useState(true);

useEffect(() => {

  setTimeout(() => {
    setLoading(false);
  }, 3000);

}, []);

if (loading) {
  return <LoadingScreen />;
}

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (

    <BrowserRouter>

      {!isLoggedIn ? (

        <Routes>

          <Route path="*" element={<Login />} />

        </Routes>

      ) : (

        <>

          <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

            <Link className="navbar-brand fw-bold" to="/">
              🚴 Bike Service Center
            </Link>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">

              <ul className="navbar-nav ms-auto">

                <li className="nav-item">
                  <Link className="nav-link" to="/add-customer">
                    Add Customer
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/add-bike">
                    Add Bike
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/add-service">
                    Add Service
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/customers">
                    Customers
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/bikes">
                    Bikes
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/services">
                    Services
                  </Link>
                </li>

                <li className="nav-item">

                  <button
                    className="btn btn-danger ms-3"
                    onClick={() => {
                      localStorage.removeItem("isLoggedIn");
                      window.location.reload();
                    }}
                  >
                    Logout
                  </button>

                </li>

              </ul>

            </div>

          </nav>

          <div className="container mt-4">

            <div className="hero-section text-center">

              <h1 className="hero-title">
                Premium Bike Service Center
              </h1>

              <p className="hero-subtitle">
                Fast • Reliable • Professional Bike Care
              </p>

            </div>

            <Routes>

              <Route path="/" element={<Navigate to="/customers" />} />

              <Route path="/add-customer" element={<AddCustomer />} />

              <Route path="/add-bike" element={<AddBike />} />

              <Route path="/add-service" element={<AddServiceRequest />} />

              <Route path="/customers" element={<ViewCustomers />} />

              <Route path="/bikes" element={<ViewBikes />} />

              <Route path="/services" element={<ViewServiceRequests />} />

            </Routes>

          </div>

        </>

      )}

    </BrowserRouter>
  );
}

export default App;