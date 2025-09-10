import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Employee } from "../types/Employee";
import EmployeeService from "../services/Employee/Service";

const EmployeesList: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    EmployeeService.getAll()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((e) => {
        console.error("Erreur lors du fetch :", e);
      });
  }, []);

  return (
    <div>
      <h2>Employees List</h2>
      {employees.length === 0 ? (
        <p>Aucun employé trouvé.</p>
      ) : (
        <ul>
          {employees.map((emp) => (
            <li key={emp.id}>
              <Link to={`/employees/${emp.id}`}>
                {emp.firstName} {emp.lastName} - {emp.mail}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EmployeesList;
