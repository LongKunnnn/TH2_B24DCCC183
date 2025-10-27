import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Student } from "../types/Student";

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    axios.get<Student[]>("https://jsonplaceholder.typicode.com/users")
      .then(res => setStudents(res.data))
      .catch(() => alert("Lỗi khi tải danh sách sinh viên!"));
  }, []);

  return (
  <div className="container">
    <h2>👨‍🎓 Danh sách sinh viên</h2>
    <ul>
      {students.map(student => (
        <li key={student.id}>
          <Link to={`/students/${student.id}`}>{student.name}</Link> - {student.email}
        </li>
      ))}
    </ul>
  </div>
);

};

export default StudentList;
