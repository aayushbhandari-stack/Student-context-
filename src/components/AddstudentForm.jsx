
import { useRef } from "react";
import { useStudents } from "../context/StudentContext";

function AddStudentForm() {
  const inputRef = useRef(null);
  const { addStudent } = useStudents();

  const handleSubmit = (e) => {
    e.preventDefault();

    addStudent(inputRef.current.value);

    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        ref={inputRef}
        placeholder="Enter student name"
      />

      <button type="submit">Add Student</button>
    </form>
  );
}

export default AddStudentForm;
