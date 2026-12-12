import React, { useEffect, useState } from "react";

const initialForm = {
  name: "",
  roll_number: "",
  email: "",
  phone: "",
  gender: "Male",
  course: "",
  year: 1,
  address: "",
};

export default function StudentForm({ selectedStudent, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (selectedStudent) {
      setForm({
        name: selectedStudent.name || "",
        roll_number: selectedStudent.roll_number || "",
        email: selectedStudent.email || "",
        phone: selectedStudent.phone || "",
        gender: selectedStudent.gender || "Male",
        course: selectedStudent.course || "",
        year: selectedStudent.year || 1,
        address: selectedStudent.address || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, year: Number(form.year) });
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold text-gray-800">
        {selectedStudent ? "Update Student" : "Add New Student"}
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["name", "Full Name", "text"],
          ["roll_number", "Roll Number", "text"],
          ["email", "Email Address", "email"],
          ["phone", "Phone Number", "tel"],
          ["course", "Course", "text"],
        ].map(([name, label, type]) => (
          <div key={name}>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              {label}
            </label>
            <input
              type={type}
              name={name}
              value={form[name]}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>
        ))}

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Gender
          </label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Year
          </label>
          <select
            name="year"
            value={form.year}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          >
            {[1, 2, 3, 4].map((year) => (
              <option key={year} value={year}>
                Year {year}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Address
          </label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            rows="3"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
        >
          {selectedStudent ? "Update Student" : "Add Student"}
        </button>

        {selectedStudent && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg bg-gray-200 px-5 py-2 text-gray-700 hover:bg-gray-300"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
