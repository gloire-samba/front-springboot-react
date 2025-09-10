import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { Employee } from "../types/Employee";
import EmployeeService from "../services/Employee/Service";

const EmployeeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [employee, setEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    if (id) {
      EmployeeService.get(id)
        .then((response) => setEmployee(response.data))
        .catch((e) => console.error("Erreur lors du fetch :", e));
    }
  }, [id]);

  if (!employee) {
    return <p>Aucun employé trouvé.</p>;
  }

  return (
    <div>
      <h2>Employee Details</h2>
      <p><strong>ID:</strong> {employee.id}</p>
      <p><strong>Name:</strong> {employee.firstName} {employee.lastName}</p>
      <p><strong>Email:</strong> {employee.mail}</p>
    </div>
  );
};

export default EmployeeDetails;
