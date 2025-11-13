import React, { useState, useEffect } from "react";
import axios from "axios";

function Properties() {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    address: "",
    rent_amount: "",
    status: "available",
    image_url: "",
  });

  // Fetch all properties on page load
  useEffect(() => {
    fetchProperties();
  }, []);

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
      if (form.id) {
        // Update existing property
        await axios.put(`http://localhost:4000/properties/${form.id}`, form);
        alert("✅ Property updated successfully!");
      } else {
        // Add new property
        await axios.post("http://localhost:4000/properties", form);
        alert("✅ Property added successfully!");
      }
      setForm({ id: null, name: "", address: "", rent_amount: "", status: "available", image_url: "" });
      fetchProperties();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save property");
    }
  };

  const handleEdit = (property) => {
    setForm(property);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      try {
        await axios.delete(`http://localhost:4000/properties/${id}`);
        alert("🗑️ Property deleted successfully!");
        fetchProperties();
      } catch (err) {
        console.error(err);
        alert("❌ Failed to delete property");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="w-full max-w-4xl">
        <h2 className="text-3xl text-center text-green-600 font-bold mb-8">
          Properties Management
        </h2>

        {/* Property Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
        >
          <input
            type="text"
            name="name"
            placeholder="Property Name"
            value={form.name}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md p-2 w-full"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md p-2 w-full"
          />
          <input
            type="number"
            name="rent_amount"
            placeholder="Rent Amount"
            value={form.rent_amount}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md p-2 w-full"
          />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border border-gray-300 rounded-md p-2 w-full"
          >
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
          </select>
          <input
            type="text"
            name="image_url"
            placeholder="Image URL"
            value={form.image_url}
            onChange={handleChange}
            className="border border-gray-300 rounded-md p-2 w-full md:col-span-2"
          />
          <button
            type="submit"
            className="bg-green-600 text-green p-3 rounded-md font-semibold w-full md:col-span-2 hover:bg-green-700 transition"
          >
            {form.id ? "Update Property" : "Add Property"}
          </button>
        </form>

        {/* Properties Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-3 px-4">ID</th>
                <th>Name</th>
                <th>Address</th>
                <th>Rent</th>
                <th>Status</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.length > 0 ? (
                properties.map((p) => (
                  <tr key={p.id} className="text-center border-b last:border-b-0 hover:bg-blue-500">
                    <td className="py-2 px-4">{p.id}</td>
                    <td className="py-2 px-4">{p.name}</td>
                    <td className="py-2 px-4">{p.address}</td>
                    <td className="py-2 px-4">${p.rent_amount}</td>
                    <td className="py-2 px-4">{p.status}</td>
                    <td className="py-2 px-4">
                      {p.image_url ? (
                        <img src={p.image_url} alt={p.name} className="w-16 h-16 object-cover mx-auto rounded" />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td className="py-2 px-4 space-x-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="bg-blue-600 text-black-500 px-3 py-1 rounded hover:bg-blue-700 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="bg-red-600 text-black-500 px-3 py-1 rounded hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-4 text-center text-gray-500">
                    No properties found.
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

export default Properties;
