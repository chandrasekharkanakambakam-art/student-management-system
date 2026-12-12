import React from "react";

export default function StudentTable({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-gray-500 shadow-sm">
        No students found. Add your first student!
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-gray-700">
          <tr>
            <th className="p-4">Roll Number</th>
            <th className="p-4">Name</th>
            <th className="p-4">Email</th>
            <th className="p-4">Course</th>
            <th className="p-4">Year</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="border-t hover:bg-slate-50">
              <td className="p-4 font-medium">{student.roll_number}</td>
              <td className="p-4">{student.name}</td>
              <td className="p-4">{student.email}</td>
              <td className="p-4">{student.course}</td>
              <td className="p-4">{student.year}</td>
              <td className="p-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(student)}
                    className="rounded bg-amber-100 px-3 py-1 text-amber-700 hover:bg-amber-200"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(student.id)}
                    className="rounded bg-red-100 px-3 py-1 text-red-700 hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
