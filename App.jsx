import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    task: "",
    deadline: "",
    status: "Pending",
  });

  const [tableData, setTableData] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // Track which row is being edited

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.task || !formData.deadline) {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      // Update existing task
      const updatedTasks = [...tableData];
      updatedTasks[editIndex] = formData;
      setTableData(updatedTasks);
      setEditIndex(null);
    } else {
      // Add new task
      setTableData([...tableData, formData]);
    }

    setFormData({ task: "", deadline: "", status: "Pending" });
  };

  const handleEdit = (index) => {
    setFormData(tableData[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const filteredData = tableData.filter((_, i) => i !== index);
    setTableData(filteredData);
  };

  return (
    <div style={{ backgroundColor: "#f0f8ff", minHeight: "100vh", padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Task Management</h2>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          name="task"
          value={formData.task}
          onChange={handleChange}
          placeholder="Enter Task"
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", width: "200px" }}
        />
        <input
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button
          type="submit"
          style={{
            backgroundColor: editIndex !== null ? "orange" : "#007bff",
            color: "white",
            padding: "8px 16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {editIndex !== null ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* Table Section */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "white",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#007bff", color: "white" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Task</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Deadline</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tableData.length > 0 ? (
            tableData.map((row, index) => (
              <tr key={index} style={{ textAlign: "center" }}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{row.task}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{row.deadline}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{row.status}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  <button
                    onClick={() => handleEdit(index)}
                    style={{
                      backgroundColor: "orange",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      marginRight: "5px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    style={{
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ padding: "20px", textAlign: "center", color: "gray" }}>
                No tasks added yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;

