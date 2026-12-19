function formatDate(value) {
    if (!value) {
        return "—";
    }
    return String(value).slice(0, 10);
}

export default function StudentTable({ students, onEdit, onDelete, busyId }) {
    if (students.length === 0) {
        return <p className="student-empty">No students yet. Add one above.</p>;
    }

    return (
        <div className="student-table-wrap">
            <table className="student-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Course</th>
                        <th>Date of birth</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>
                                {student.first_name} {student.last_name}
                            </td>
                            <td>{student.email}</td>
                            <td>{student.phone || "—"}</td>
                            <td>{student.course}</td>
                            <td>{formatDate(student.date_of_birth)}</td>
                            <td className="student-table-actions">
                                <button
                                    type="button"
                                    onClick={() => onEdit(student)}
                                    disabled={busyId === student.id}
                                >
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onDelete(student)}
                                    disabled={busyId === student.id}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
