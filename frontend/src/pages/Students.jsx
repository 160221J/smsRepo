import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import useAuth from "../hooks/useAuth";
import { emptyStudentForm, studentToForm } from "../utils/studentForm";

export default function Students() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const [students, setStudents] = useState([]);
    const [form, setForm] = useState(() => emptyStudentForm());
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [busyId, setBusyId] = useState(null);

    const loadStudents = useCallback(async () => {
        try {
            const response = await api.get("/api/students");
            const data = response.data;
            setStudents(Array.isArray(data) ? data : []);
            setError("");
        } catch (err) {
            if (err.response?.status === 401) {
                logout();
                navigate("/login");
                return;
            }
            setError(err.response?.data?.error || "Could not load students");
        } finally {
            setLoading(false);
        }
    }, [logout, navigate]);

    useEffect(() => {
        let cancelled = false;

        api.get("/api/students")
            .then((response) => {
                if (cancelled) {
                    return;
                }
                const data = response.data;
                setStudents(Array.isArray(data) ? data : []);
                setError("");
            })
            .catch((err) => {
                if (cancelled) {
                    return;
                }
                if (err.response?.status === 401) {
                    logout();
                    navigate("/login");
                    return;
                }
                setError(err.response?.data?.error || "Could not load students");
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [logout, navigate]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const resetForm = () => {
        setForm(emptyStudentForm());
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        setStatus("");

        try {
            if (editingId) {
                await api.put(`/api/students/${editingId}`, form);
                setStatus("Student updated.");
            } else {
                await api.post("/api/students", form);
                setStatus("Student created.");
            }
            resetForm();
            await loadStudents();
        } catch (err) {
            setError(err.response?.data?.error || "Save failed");
        } finally {
            setBusy(false);
        }
    };

    const handleEdit = (student) => {
        setEditingId(student.id);
        setForm(studentToForm(student));
        setStatus("");
        setError("");
    };

    const handleDelete = async (student) => {
        const name = `${student.first_name} ${student.last_name}`.trim();
        if (!window.confirm(`Delete ${name || "this student"}?`)) {
            return;
        }

        setBusyId(student.id);
        setError("");
        setStatus("");
        try {
            await api.delete(`/api/students/${student.id}`);
            if (editingId === student.id) {
                resetForm();
            }
            setStatus("Student deleted.");
            await loadStudents();
        } catch (err) {
            setError(err.response?.data?.error || "Delete failed");
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="container students-page">
            <h1>Students</h1>
            <p>
                <Link to="/dashboard">Back to dashboard</Link>
            </p>

            <h2>{editingId ? `Edit student #${editingId}` : "Add student"}</h2>
            <StudentForm
                form={form}
                onChange={handleChange}
                onSubmit={handleSubmit}
                onCancel={editingId ? resetForm : undefined}
                submitLabel={editingId ? "Save changes" : "Add student"}
                busy={busy}
            />

            {error && <p className="student-error">{error}</p>}
            {status && <p className="student-status">{status}</p>}

            <h2>All students</h2>
            {loading ? (
                <p>Loading…</p>
            ) : (
                <StudentTable
                    students={students}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    busyId={busyId}
                />
            )}
        </div>
    );
}
