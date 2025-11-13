import React, { useState, useEffect } from "react";
import axios from "axios";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState({
    id: null,
    tenant_id: "",
    amount: "",
    payment_date: "",
    status: "pending",
  });

  // Fetch all payments
  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await axios.get("http://localhost:4000/payments");
      setPayments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (form.id) {
        await axios.put(`http://localhost:4000/payments/${form.id}`, form);
        alert("✅ Payment updated successfully!");
      } else {
        await axios.post("http://localhost:4000/payments", form);
        alert("✅ Payment added successfully!");
      }
      setForm({ id: null, tenant_id: "", amount: "", payment_date: "", status: "pending" });
      fetchPayments();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save payment");
    }
  };

  const handleEdit = (payment) => {
    setForm(payment);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this payment?")) {
      try {
        await axios.delete(`http://localhost:4000/payments/${id}`);
        alert("🗑️ Payment deleted successfully!");
        fetchPayments();
      } catch (err) {
        console.error(err);
        alert("❌ Failed to delete payment");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="w-full max-w-3xl">
        <h2 className="text-3xl text-center text-green-600 font-bold mb-8">
          Payments Management
        </h2>

        {/* Payment Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
        >
          <input
            type="number"
            name="tenant_id"
            placeholder="Tenant ID"
            value={form.tenant_id}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md p-2 w-full"
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md p-2 w-full"
          />
          <input
            type="date"
            name="payment_date"
            value={form.payment_date}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md p-2 w-full"
          />
          <input
            type="text"
            name="status"
            placeholder="Status (paid/pending)"
            value={form.status}
            onChange={handleChange}
            className="border border-gray-300 rounded-md p-2 w-full"
          />
          <button
            type="submit"
            className="bg-green-600 text-black p-3 rounded-md font-semibold w-full md:col-span-2 hover:bg-green-700 transition"
          >
            {form.id ? "Update Payment" : "Add Payment"}
          </button>
        </form>

        {/* Payments Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-3 px-4">ID</th>
                <th>Tenant ID</th>
                <th>Amount</th>
                <th>Payment Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.length ? (
                payments.map((p) => (
                  <tr key={p.id} className="text-center border-b last:border-b-0 hover:bg-gray-50">
                    <td className="py-2 px-4">{p.id}</td>
                    <td className="py-2 px-4">{p.tenant_id}</td>
                    <td className="py-2 px-4">${p.amount}</td>
                    <td className="py-2 px-4">{p.payment_date}</td>
                    <td className="py-2 px-4">{p.status}</td>
                    <td className="py-2 px-4 space-x-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-4 text-center text-gray-500">
                    No payments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Payments;
