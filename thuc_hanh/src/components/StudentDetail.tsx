import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Student } from "../types/Student";

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    axios.get<Student>(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => setStudent(res.data))
      .catch(() => alert("Không tìm thấy sinh viên!"));
  }, [id]);

  return (
  <div className="container">
    <h2>Thông tin chi tiết</h2>
    {student ? (
      <>
        <p><b>Họ tên:</b> {student.name}</p>
        <p><b>Email:</b> {student.email}</p>
        <Link to="/students">← Quay lại danh sách</Link>
      </>
    ) : (
      <p>Đang tải...</p>
    )}
  </div>
);

};

export default StudentDetail;
