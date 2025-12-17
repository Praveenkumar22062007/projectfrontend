import axios from "axios";

const URL = "http://localhost:5000/api/students";

export const getallStudents = () => axios.get(URL);
export const addStudent = (student) => axios.post(URL, student);
export const updateStudent = (id, student) => axios.put(`${URL}/${id}`, student);
export const deleteStudent = (id) => axios.delete(`${URL}/${id}`);

