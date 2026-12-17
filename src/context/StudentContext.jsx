
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const StudentContext = createContext(undefined);

export function StudentProvider({ children }) {
  const [students, setStudents] = useLocalStorage("students", [
    { id: 1, name: "Ram", present: true },
    { id: 2, name: "Sita", present: false },
  ]);

  // Add a new student
  const addStudent = (name) => {
    const cleanName = name.trim();

    if (!cleanName) return;

    setStudents((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: cleanName,
        present: false,
      },
    ]);
  };

  // Toggle student attendance
  const togglePresent = (id) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? { ...student, present: !student.present }
          : student
      )
    );
  };

  // Remove a student
  const removeStudent = (id) => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );
  };

  const value = {
    students,
    addStudent,
    togglePresent,
    removeStudent,
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);

  if (context === undefined) {
    throw new Error(
      "useStudents must be used inside a StudentProvider"
    );
  }

  return context;
}
