import { useState } from "react";
import api from "../services/api";

function AddCustomer() {

  const [customer, setCustomer] = useState({
    name: "",
    phone: ""
  });

  const handleChange = (e) => {

    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/customers", customer);

      alert("Customer Added Successfully");

      setCustomer({
        name: "",
        phone: ""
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
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200"
            alt="customer"
            className="page-image shadow-lg"
          />

        </div>

        <div className="col-md-6">

          <div className="card shadow-lg border-0 rounded-4 p-4 page-card-animation">

            <h2 className="mb-4 text-primary">
              Add Customer
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label>Customer Name</label>

                <input
                  type="text"
                  name="name"
                  value={customer.name}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter customer name"
                />

              </div>

              <div className="mb-3">

                <label>Phone Number</label>

                <input
                  type="text"
                  name="phone"
                  value={customer.phone}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter phone number"
                />

              </div>

              <button className="btn btn-primary w-100">
                Save Customer
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddCustomer;