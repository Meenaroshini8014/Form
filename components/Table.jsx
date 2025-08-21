import React from "react";

function Table({ tableData }) {
  return (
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
        </tr>
      </thead>
      <tbody>
        {tableData.length > 0 ? (
          tableData.map((row, index) => (
            <tr key={index} style={{ textAlign: "center" }}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{row.task}</td>

              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{row.deadline}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{row.status}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" style={{ padding: "20px", textAlign: "center", color: "gray" }}>
              No tasks available
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default Table;
