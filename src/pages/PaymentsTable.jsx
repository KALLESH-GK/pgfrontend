import React, { useState, useEffect } from "react";
import { useAuth } from "./authContext"; // for token
import "./PaymentsTable.css"; // optional css

const PaymentsTable = () => {
  const { token } = useAuth();
  const BASE_URL = "https://malnadpgbackend.onrender.com/api";

  const [payments, setPayments] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  const fetchPayments = async () => {
    if (!token) return;

    setLoading(true);
    try {
      let url = `${BASE_URL}/payments`;
      if (statusFilter !== "All") {
        url += `?status=${encodeURIComponent(statusFilter)}`;
      }

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error(`Failed to fetch payments: ${res.status}`);
      const data = await res.json();

      const paymentsList = Array.isArray(data) ? data : data.payments || [];

      // Add due date & status logic
      const updatedPayments = paymentsList.map((p) => {
        const paymentDate = new Date(p.created_at);
        const today = new Date();

        // Next due date = same day next month
        const dueDate = new Date(paymentDate);
        dueDate.setMonth(dueDate.getMonth() + 1);

        let customStatus = p.status;

        // If today's date >= due date and no payment found after dueDate -> show "Due"
        if (today >= dueDate && p.status !== "Approved") {
          customStatus = "Due";
        }

        return {
          ...p,
          dueDate,
          customStatus,
        };
      });

      setPayments(updatedPayments);
    } catch (err) {
      console.error("Error fetching payments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [statusFilter]);

  return (
    <div className="payments-container">
      <h2>Payment Details</h2>

      <div className="filter-section">
        <label>Filter by Status: </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Approved">Approved</option>
          <option value="Not Approved">Not Approved</option>
          <option value="Due">Due</option>
        </select>
      </div>

      {loading ? (
        <p>Loading payments...</p>
      ) : payments.length === 0 ? (
        <p>No payments found.</p>
      ) : (
        <table className="payments-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Paid Date</th>
              <th>Next Due Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name || "N/A"}</td>
                <td>₹{p.amount}</td>
                <td>{p.customStatus}</td>
                <td>{new Date(p.created_at).toLocaleDateString()}</td>
                <td>{p.dueDate.toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PaymentsTable;
