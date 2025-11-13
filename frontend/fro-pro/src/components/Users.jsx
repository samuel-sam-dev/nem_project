import React, { useState, useEffect } from "react";
import axios from "axios";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    id: null,
    name: "",
    email: "",
    age: " ",
    password: "",
    role: "tenant",  
  });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:4000/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Fetch errors:", err);
      alert("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (form.id) {
        await axios.put(`http://localhost:4000/users/${form.id}`, form);
        alert("User updated successfully!");
      } else {
        await axios.post("http://localhost:4000/users", form);
        alert("User added successfully!");
      }
      setForm({ id: null, name: "", email: "", age: "", password: "", role: "tenant" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:4000/users/${id}`);
        fetchUsers();
      } catch (err) {
        console.error(err);
        alert("Failed to delete user");
      }
    }
  };

  const handleEdit = (user) => {
    setForm({
      id: user.id,
      name: user.name,
      email: user.email,
      age: user.age,
      password: "",
      role: user.role,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-10 px-6">
      <div className="max-w-7xl mx-auto bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent mb-10">
          👥 User Management
        </h1>

        {/* Form Section */}
        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl shadow-inner mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <div className="flex flex-col">
            <label className="font-semibold text-gray-600">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-gray-600">Age</label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              required
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-gray-600">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder={form.id ? "Leave blank to keep current password" : ""}
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-gray-600">Role</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            >
              <option value="tenant">Tenant</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400 text-white font-semibold py-3 rounded-lg shadow-md hover:from-indigo-500 hover:to-cyan-300 transform hover:scale-105 transition-all duration-300"
          >
            {form.id ? "💾 Update User" : "➕ Add User"}
          </button>
        </form>

        {/* Table Section */}
        <div className="overflow-x-auto">
          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : (
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-lg">
              <thead className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white">
                <tr>
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Age</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((u) => (
                    <tr
                      key={u.id}
                      className="border-b hover:bg-gray-50 transition-all duration-200"
                    >
                      <td className="py-3 px-4">{u.id}</td>
                      <td className="py-3 px-4 font-medium">{u.name}</td>
                      <td className="py-3 px-4">{u.email}</td>
                      <td className="py-3 px-4">{u.age}</td>
                      <td className="py-3 px-4 capitalize">{u.role}</td>
                      <td className="py-3 px-4 flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(u)}
                          className="bg-gradient-to-r from-green-500 to-emerald-400 text-white px-5 py-2 rounded-full shadow-md hover:from-green-400 hover:to-emerald-300 hover:scale-105 hover:shadow-lg transition-all duration-300"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="bg-gradient-to-r from-red-500 to-rose-400 text-white px-5 py-2 rounded-full shadow-md hover:from-red-400 hover:to-rose-300 hover:scale-105 hover:shadow-lg transition-all duration-300"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-6 text-gray-500">
                      No users found 😔
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Users;
