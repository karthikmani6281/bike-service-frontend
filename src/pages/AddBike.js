import { useState } from "react";
import api from "../services/api";

function AddBike() {

  const [bike, setBike] = useState({
    model: "",
    numberPlate: "",
    customerId: ""
  });

  const handleChange = (e) => {

    setBike({
      ...bike,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/bikes", bike);

      alert("Bike Added Successfully");

      setBike({
        model: "",
        numberPlate: "",
        customerId: ""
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
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200"
            alt="bike"
            className="page-image shadow-lg"
          />

        </div>

        <div className="col-md-6">

          <div className="card shadow-lg border-0 rounded-4 p-4 page-card-animation">

            <h2 className="mb-4 text-success">
              Add Bike
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label>Bike Model</label>

                <input
                  type="text"
                  name="model"
                  value={bike.model}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter bike model"
                />

              </div>

              <div className="mb-3">

                <label>Number Plate</label>

                <input
                  type="text"
                  name="numberPlate"
                  value={bike.numberPlate}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter number plate"
                />

              </div>

              <div className="mb-3">

                <label>Customer ID</label>

                <input
                  type="number"
                  name="customerId"
                  value={bike.customerId}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter customer ID"
                />

              </div>

              <button className="btn btn-success w-100">
                Save Bike
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddBike;