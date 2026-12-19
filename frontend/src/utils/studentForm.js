export function emptyStudentForm() {
    return {
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        course: "",
        date_of_birth: "",
    };
}

export function studentToForm(student) {
    return {
        first_name: student.first_name || "",
        last_name: student.last_name || "",
        email: student.email || "",
        phone: student.phone || "",
        course: student.course || "",
        date_of_birth: String(student.date_of_birth || "").slice(0, 10),
    };
}
