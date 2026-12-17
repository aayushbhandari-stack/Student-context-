
import { useStudents } from "../context/StudentContext";
import AddStudentForm from "../components/AddStudentForm";

function Students() {
  const { students, togglePresent, removeStudent } = useStudents();

  return (
    <div>
      <h1>Student Attendance</h1>

      <AddStudentForm />

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        students.map((student) => (
          <div key={student.id}>
            <span>
              {student.name} -{" "}
              {student.present ? "Present" : "Absent"}
            </span>

            <button onClick={() => togglePresent(student.id)}>
              Toggle Attendance
            </button>

            <button onClick={() => removeStudent(student.id)}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Students;
