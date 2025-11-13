import React, { useState, useEffect } from "react";
import axios from "axios";

function Tenants() {
  const [tenants, setTenants] = useState([]);
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState({
    user_id: "",
    property_id: "",
    lease_start_date: "",
    lease_end_date: "",
    rent_due_day: "",
  });

  useEffect(() => {
    fetchTenants();
    fetchUsers();
    fetchProperties();
  }, []);

  const fetchTenants = async () => {
    try {
      const res = await axios.get("http://localhost:4000/tenants");
      setTenants(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProperties = async () => {
    try {
      const res = await axios.get("http://localhost:4000/properties");
      setProperties(res.data);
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
      await axios.post("http://localhost:4000/tenants", form);
      alert("✅ Tenant added successfully!");
      setForm({
        user_id: "",
        property_id: "",
        lease_start_date: "",
        lease_end_date: "",
        rent_due_day: "",
      });
      fetchTenants();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to add tenant");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-100 to-blue-200 flex justify-center items-start p-10">
      <div className="w-full max-w-7xl bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl border border-white/40 p-10">
        <h2 className="text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-blue-700 to-indigo-500 bg-clip-text text-transparent drop-shadow-md">
          🏠 Tenant Management
        </h2>

        {/* Tenant Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-r from-white/80 to-white/60 p-8 rounded-2xl shadow-inner mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <div className="flex flex-col">
            <label htmlFor="user_id" className="font-semibold text-gray-700">
              User
            </label>
            <select
              id="user_id"
              name="user_id"
              value={form.user_id}
              onChange={handleChange}
              required
              className="mt-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select User</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="property_id" className="font-semibold text-gray-700">
              Property
            </label>
            <select
              id="property_id"
              name="property_id"
              value={form.property_id}
              onChange={handleChange}
              required
              className="mt-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Property</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.name} ({property.address})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="lease_start_date" className="font-semibold text-gray-700">
              Lease Start Date
            </label>
            <input
              type="date"
              id="lease_start_date"
              name="lease_start_date"
              value={form.lease_start_date}
              onChange={handleChange}
              required
              className="mt-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="lease_end_date" className="font-semibold text-gray-700">
              Lease End Date
            </label>
            <input
              type="date"
              id="lease_end_date"
              name="lease_end_date"
              value={form.lease_end_date}
              onChange={handleChange}
              required
              className="mt-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="rent_due_day" className="font-semibold text-gray-700">
              Rent Due Day
            </label>
            <input
              type="number"
              id="rent_due_day"
              name="rent_due_day"
              value={form.rent_due_day}
              onChange={handleChange}
              required
              min="1"
              max="31"
              placeholder="Enter rent due day"
              className="mt-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-400 text-white font-bold py-3 rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            ➕ Add Tenant
          </button>
        </form>

        {/* Tenants Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <thead className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">User</th>
                <th className="py-3 px-4 text-left">Property</th>
                <th className="py-3 px-4 text-left">Lease Start</th>
                <th className="py-3 px-4 text-left">Lease End</th>
                <th className="py-3 px-4 text-left">Rent Due</th>
              </tr>
            </thead>
            <tbody>
              {tenants.length > 0 ? (
                tenants.map((t) => (
                  <tr
                    key={t.id}
                    className="hover:bg-blue-50 transition-all duration-200 border-b last:border-b-0"
                  >
                    <td className="py-3 px-4">{t.id}</td>
                    <td className="py-3 px-4 font-medium">{t.tenant_name}</td>
                    <td className="py-3 px-4">{t.property_name}</td>
                    <td className="py-3 px-4">{t.lease_start_date}</td>
                    <td className="py-3 px-4">{t.lease_end_date}</td>
                    <td className="py-3 px-4">{t.rent_due_day}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-6 text-gray-500 italic"
                  >
                    No tenants found 💤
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

export default Tenants;
