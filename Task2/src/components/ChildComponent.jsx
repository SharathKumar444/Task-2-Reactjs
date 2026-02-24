import React from "react";

function ChildComponent(props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "10px" }}>
      <p><strong>Name:</strong> {props.name}</p>
      <p><strong>Age:</strong> {props.age}</p>
      <p><strong>Email:</strong> {props.email}</p>
      <p><strong>Phone:</strong> {props.phone}</p>
      <p><strong>City:</strong> {props.city}</p>
      <p><strong>Qualification:</strong> {props.qualification}</p>
      <p><strong>Experience:</strong> {props.experience}</p>
    </div>
  );
}

export default ChildComponent;