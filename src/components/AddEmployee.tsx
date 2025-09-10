import React, { useState } from "react";
import { Employee } from "../types/Employee";
import EmployeeService from "../services/Employee/Service";

const AddEmployee: React.FC = () => {
  const [employee, setEmployee] = useState<Employee>({
    id: undefined as unknown as number,
    firstName: "",
    lastName: "",
    mail: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Employee to add:", employee);
    EmployeeService.create(employee)
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={employee.firstName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={employee.lastName}
          onChange={handleChange}
        />
        <input
          type="email"
          name="emailId"
          placeholder="Email"
          value={employee.mail}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={employee.password}
          onChange={handleChange}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AddEmployee;
