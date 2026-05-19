import { useState } from "react";
import api from "../services/api";

function AddServiceRequest() {

  const [service, setService] = useState({
    serviceType: "",
    status: "",
    bikeId: ""
  });

  const handleChange = (e) => {

    setService({
      ...service,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/services", service);

      alert("Service Request Added");

      setService({
        serviceType: "",
        status: "",
        bikeId: ""
      });

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="container mt-5">

      <div className="row align-items-center">

        <div className="col-md-6">

          <img
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1200"
            alt="service"
            className="page-image shadow-lg"
          />

        </div>

        <div className="col-md-6">

          <div className="card shadow-lg border-0 rounded-4 p-4 page-card-animation">

            <h2 className="mb-4 text-warning">
              Add Service Request
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label>Service Type</label>

                <input
                  type="text"
                  name="serviceType"
                  value={service.serviceType}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter service type"
                />

              </div>

              <div className="mb-3">

                <label>Status</label>

                <input
                  type="text"
                  name="status"
                  value={service.status}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter status"
                />

              </div>

              <div className="mb-3">

                <label>Bike ID</label>

                <input
                  type="number"
                  name="bikeId"
                  value={service.bikeId}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter bike ID"
                />

              </div>

              <button className="btn btn-warning w-100">
                Save Service
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddServiceRequest;