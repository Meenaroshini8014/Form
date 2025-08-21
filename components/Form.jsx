
import React from "react";

function Form({ handleChange, handleSubmit, formData }) {
  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
      <input
        type="text"
        name="task"
        value={formData.task}
        onChange={handleChange}
        placeholder="Enter Task"
      />
    
      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
      <button type="submit" style={{ backgroundColor: "#007bff", color: "white", padding: "6px 12px", border: "none", borderRadius: "5px" }}>
        Add Task
      </button>
    </form>
  );
}

export default Form;
