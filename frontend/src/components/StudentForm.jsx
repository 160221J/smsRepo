export default function StudentForm({
    form,
    onChange,
    onSubmit,
    onCancel,
    submitLabel,
    busy,
}) {
    return (
        <form className="student-form" onSubmit={onSubmit}>
            <input
                name="first_name"
                placeholder="First name"
                value={form.first_name}
                onChange={onChange}
                required
            />
            <input
                name="last_name"
                placeholder="Last name"
                value={form.last_name}
                onChange={onChange}
                required
            />
            <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={onChange}
                required
            />
            <input
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={onChange}
            />
            <input
                name="course"
                placeholder="Course"
                value={form.course}
                onChange={onChange}
                required
            />
            <input
                name="date_of_birth"
                type="date"
                value={form.date_of_birth}
                onChange={onChange}
                required
            />
            <div className="student-form-actions">
                <button type="submit" disabled={busy}>
                    {submitLabel}
                </button>
                {onCancel && (
                    <button type="button" onClick={onCancel} disabled={busy}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}
