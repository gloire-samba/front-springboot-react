import { Employee } from "../../types/Employee";
import http from "../../http-common";




const getAll = () => {
  return http.get<Array<Employee>>("/employees");
};

const get = (id: any) => {
  return http.get<Employee>(`/employees/${id}`);
};

const create = (data: Employee) => {
  return http.post<Employee>("/employees", data);
};

const update = (id: any, data: Employee) => {
  return http.put<any>(`/employees/${id}`, data);
};

const remove = (id: any) => {
  return http.delete<any>(`/employees/${id}`);
};

const removeAll = () => {
  return http.delete<any>(`/employees`);
};

const findByName = (name: string) => {
  return http.get<Array<Employee>>(`/employees?name=${name}`);
};

const EmployeeService = {
  getAll,
  get,
  create,
  update,
  remove,
  removeAll,
  findByName,
};

export default EmployeeService;