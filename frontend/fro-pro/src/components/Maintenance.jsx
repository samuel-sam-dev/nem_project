import React, { useEffect, useState } from "react";
import api from "./api"; // axios instance (baseURL = http://localhost:4000)

 function Maintenance() {
  const [maintenanceList, setMaintenanceList] = useState([]);
  const [form, setForm] = useState({
    tenant_id: "",
    property_id: "",
    description: "",
    status: "open",
  });
  const [editId, setEditId] = useState(null);

  // ✅ Fetch all maintenance records
  const fetchMaintenance = async () => {
    try {
      const res = await api.get("/maintenance");
      setMaintenanceList(res.data);
    } catch (err) {
      console.error("Error fetching maintenance:", err);
    }
  };

  useEffect(() => {
    fetchMaintenance();
  }, []);

  // ✅ Add or Update Maintenance
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/maintenance/${editId}`, form);
      } else {
        await api.post("/maintenance", form);
      }
      setForm({
        tenant_id: "",
        property_id: "",
        description: "",
        status: "open",
      });
      setEditId(null);
      fetchMaintenance();
    } catch (err) {
      console.error("Error saving maintenance:", err);
    }
  };

  // ✅ Edit maintenance
  const handleEdit = (record) => {
    setForm({
      tenant_id: record.tenant_id,
      property_id: record.property_id,
      description: record.description,
      status: record.status,
    });
    setEditId(record.id);
  };

  // ✅ Delete maintenance
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await api.delete(`/maintenance/${id}`);
      fetchMaintenance();
    } catch (err) {
      console.error("Error deleting maintenance:", err);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">🧰 Maintenance Management</h1>

      {/* ✅ Form Section */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <input
          type="number"
          placeholder="Tenant ID"
          value={form.tenant_id}
          onChange={(e) => setForm({ ...form, tenant_id: e.target.value })}
          className="border p-2 rounded w-full"
          required
        />

        <input
          type="number"
          placeholder="Property ID"
          value={form.property_id}
          onChange={(e) => setForm({ ...form, property_id: e.target.value })}
          className="border p-2 rounded w-full"
          required
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2 rounded col-span-1 md:col-span-2"
          required
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="border p-2 rounded w-full"
        >
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          {editId ? "Update Maintenance" : "Add Maintenance"}
        </button>
      </form>

      {/* ✅ Table Section */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Tenant</th>
              <th className="p-3 border">Property</th>
              <th className="p-3 border">Description</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {maintenanceList.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="p-3 border">{item.id}</td>
                <td className="p-3 border">{item.tenant_name || item.tenant_id}</td>
                <td className="p-3 border">{item.property_name || item.property_id}</td>
                <td className="p-3 border">{item.description}</td>
                <td className="p-3 border">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      item.status === "completed"
                        ? "bg-green-200 text-green-800"
                        : item.status === "in_progress"
                        ? "bg-yellow-200 text-yellow-800"
                        : "bg-red-200 text-red-800"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="p-3 border">
                  {new Date(item.created_at).toLocaleDateString()}
                </td>
                <td className="p-3 border text-center space-x-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-yellow-400 px-3 py-1 rounded text-white hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {maintenanceList.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center p-4 text-gray-500">
                  No maintenance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


export default Maintenance