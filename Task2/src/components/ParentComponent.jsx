import React from "react";
import ChildComponent from "./ChildComponent";

function ParentComponent() {
  const users = [
    {
      name: "Sharath",
      age: 25,
      email: "sharath@gmail.com",
      phone: "9876543210",
      city: "Hyderabad",
      qualification: "B.Tech",
      experience: "2 Years"
    },
    {
      name: "Bharath",
      age: 24,
      email: "bharath@gmail.com",
      phone: "9123456780",
      city: "Bangalore",
      qualification: "B.Sc",
      experience: "1 Year"
    },
    {
      name: "Kiran",
      age: 27,
      email: "kiran@gmail.com",
      phone: "9988776655",
      city: "Chennai",
      qualification: "MCA",
      experience: "3 Years"
    },
    {
      name: "Harika",
      age: 26,
      email: "harika@gmail.com",
      phone: "9012345678",
      city: "Pune",
      qualification: "MBA",
      experience: "2.5 Years"
    },
    {
      name: "Lavanya",
      age: 28,
      email: "lavanya@gmail.com",
      phone: "8899776655",
      city: "Delhi",
      qualification: "B.Tech",
      experience: "4 Years"
    }
  ];

  return (
    <div>
      <h2>Employee Details</h2>

      {users.map((user, index) => (
        <ChildComponent
          key={index}
          name={user.name}
          age={user.age}
          email={user.email}
          phone={user.phone}
          city={user.city}
          qualification={user.qualification}
          experience={user.experience}
        />
      ))}
    </div>
  );
}

export default ParentComponent;