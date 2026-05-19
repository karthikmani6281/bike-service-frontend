// src/pages/ViewServiceRequests.js

import { useEffect, useState } from "react";
import api from "../services/api";

function ViewServiceRequests() {

  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {

    try {

      const response = await api.get("/services");

      setServices(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="container mt-5">

      <div className="row align-items-center">

        <div className="col-md-5">

          <div className="view-service-animation">

            <div className="gear gear1">
              ⚙️
            </div>

            <div className="gear gear2">
              ⚙️
            </div>

            <div className="mechanic">
              🧑‍🔧
            </div>

            <h2 className="view-animation-title">
              Service Requests
            </h2>

          </div>

        </div>

        <div className="col-md-7">

          <div className="card shadow-lg border-0 rounded-4 p-4 view-card-animation">

            <h2 className="mb-4 text-warning">
              Service Requests
            </h2>

            <table className="table table-hover table-striped">

              <thead className="table-dark">

                <tr>
                  <th>ID</th>
                  <th>Service Type</th>
                  <th>Status</th>
                  <th>Bike ID</th>
                </tr>

              </thead>

              <tbody>

                {services.map((service) => (

                  <tr key={service.serviceId}>

                    <td>{service.serviceId}</td>
                    <td>{service.serviceType}</td>
                    <td>{service.status}</td>
                    <td>{service.bikeId}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewServiceRequests;