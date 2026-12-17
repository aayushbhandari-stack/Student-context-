
import { useStudents } from "../context/StudentContext";

function StudentCount() {
  const { students } = useStudents();

  const presentCount = students.filter(
    (student) => student.present
  ).length;

  return (
    <span>
      Present: {presentCount} / Total: {students.length}
    </span>
  );
}

export default StudentCount;
