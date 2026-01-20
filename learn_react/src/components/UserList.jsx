import React from "react";

function UserList() {
  const userList = [
    { id: 1, name: "Vishal", age: 22 },
    { id: 2, name: "Neha", age: 25 },
    { id: 3, name: "Rohan", age: 28 },
    { id: 4, name: "Ananya", age: 24 },
  ];

  return (
    <div>
      {userList.map(({ id, name, age }) => (
        <ul key={id}>
          <li>ID: {id}</li>
          <li>Name: {name}</li>
          <li>Age: {age}</li>
        </ul>
      ))}
    </div>
  );
}

export default UserList;
