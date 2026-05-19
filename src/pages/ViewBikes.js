// src/pages/ViewBikes.js

import { useEffect, useState } from "react";
import api from "../services/api";

function ViewBikes() {

  const [bikes, setBikes] = useState([]);

  useEffect(() => {
    fetchBikes();
  }, []);

  const fetchBikes = async () => {

    try {

      const response = await api.get("/bikes");

      setBikes(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="container mt-5">

      <div className="row align-items-center">

        <div className="col-md-5">

          <div className="view-bike-animation">

            <div className="bike-road-view"></div>

            <div className="bike1">
              🏍️
            </div>

            <div className="bike2">
              🏍️
            </div>

            <h2 className="view-animation-title">
              Bike Records
            </h2>

          </div>

        </div>

        <div className="col-md-7">

          <div className="card shadow-lg border-0 rounded-4 p-4 view-card-animation">

            <h2 className="mb-4 text-success">
              Bike Details
            </h2>

            <table className="table table-hover table-striped">

              <thead className="table-dark">

                <tr>
                  <th>ID</th>
                  <th>Model</th>
                  <th>Number Plate</th>
                  <th>Customer ID</th>
                </tr>

              </thead>

              <tbody>

                {bikes.map((bike) => (

                  <tr key={bike.bikeId}>

                    <td>{bike.bikeId}</td>
                    <td>{bike.model}</td>
                    <td>{bike.numberPlate}</td>
                    <td>{bike.customerId}</td>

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

export default ViewBikes;