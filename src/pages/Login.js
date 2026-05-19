import { useState } from "react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (email === "admin@gmail.com" && password === "admin2026") {

      localStorage.setItem("isLoggedIn", "true");

      window.location.reload();

    } else {

      alert("Invalid Email or Password");
    }
  };

  return (

    <div className="container-fluid login-bg min-vh-100 d-flex align-items-center position-relative">

      <div className="floating-icon icon1">🏍️</div>
      <div className="floating-icon icon2">⚙️</div>
      <div className="floating-icon icon3">🔧</div>
      <div className="floating-icon icon4">🛞</div>

      <div className="row w-100 align-items-center">

        <div className="col-md-7 p-5">

          <h1 className="glow-text fw-bold display-3 mb-4">
            Premium Bike Service Center
          </h1>

          <p className="text-light fs-5 mb-5">
            Fast • Reliable • Professional Bike Care
          </p>

          <img
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200"
            alt="bike"
            className="login-bike-image shadow-lg mb-5"
          />

          <div className="row g-4">

            <div className="col-md-6">

              <div className="flip-card">

                <div className="flip-card-inner">

                  <div className="flip-card-front wash-card">

                    <h3>Bike Washing</h3>

                  </div>

                  <div className="flip-card-back">

                    <p>
                      Complete foam wash and polishing.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <div className="col-md-6">

              <div className="flip-card">

                <div className="flip-card-inner">

                  <div className="flip-card-front engine-card">

                    <h3>Engine Repair</h3>

                  </div>

                  <div className="flip-card-back">

                    <p>
                      Professional engine repair service.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <div className="col-md-6">

              <div className="flip-card">

                <div className="flip-card-inner">

                  <div className="flip-card-front oil-card">

                    <h3>Oil Change</h3>

                  </div>

                  <div className="flip-card-back">

                    <p>
                      Premium oil replacement for smooth ride.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <div className="col-md-6">

              <div className="flip-card">

                <div className="flip-card-inner">

                  <div className="flip-card-front service-card">

                    <h3>General Service</h3>

                  </div>

                  <div className="flip-card-back">

                    <p>
                      Complete bike inspection and maintenance.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow-lg border-0 rounded-4 p-4 mt-5 login-box-animation">

            <h2 className="text-center mb-4 fw-bold login-title-animation">
              Admin Login
            </h2>

            <form onSubmit={handleLogin}>

              <div className="mb-3">

                <label>Email</label>

                <input
                  type="email"
                  className="form-control input-animation"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

              </div>

              <div className="mb-3">

                <label>Password</label>

                <input
                  type="password"
                  className="form-control input-animation"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

              </div>

              <button className="btn btn-dark w-100 mt-2 login-btn-animation">
                Login
              </button>

            </form>

         

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;