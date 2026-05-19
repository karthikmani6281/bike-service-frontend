// src/pages/ViewCustomers.js

import { useEffect, useState } from "react";
import api from "../services/api";

function ViewCustomers() {

  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {

    try {

      const response = await api.get("/customers");

      setCustomers(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="container mt-5">

      <div className="row align-items-center">

        <div className="col-md-5">

          <div className="view-customer-animation">

            <div className="customer-card customer1">
              👨
            </div>

            <div className="customer-card customer2">
              👩
            </div>

            <div className="customer-card customer3">
              🧑
            </div>

            <div className="customer-card customer4">
              🧑‍🔧
            </div>

            <h2 className="view-animation-title">
              Customer Records
            </h2>

          </div>

        </div>

        <div className="col-md-7">

          <div className="card shadow-lg border-0 rounded-4 p-4 view-card-animation">

            <h2 className="mb-4 text-primary">
              Customer Details
            </h2>

          <table className="table table-hover table-striped text-center align-middle">

              <thead className="table-dark">

                <tr>
                 <th style={{width:"120px"}}>ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                </tr>

              </thead>

              <tbody>

                {customers.map((customer) => (

               <tr key={customer.id}>

                <td className="fw-bold text-primary">
  {customer.id}
</td>
                    <td>{customer.name}</td>
                    <td>{customer.phone}</td>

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

export default ViewCustomers;