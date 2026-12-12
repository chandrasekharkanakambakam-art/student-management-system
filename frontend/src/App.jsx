import React, { useEffect, useMemo, useState } from "react";
import API from "./services/api";
import Login from "./components/Login";
import Register from "./components/Register";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  FileText,
  CalendarDays,
  CreditCard,
  BarChart3,
  Bell,
  Settings,
  Menu,
  X,
  Search,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Download,
  Eye,
  LogOut,
  ChevronRight,
  UserRound,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Students", icon: Users },
  { name: "Teachers", icon: GraduationCap },
  { name: "Courses", icon: BookOpen },
  { name: "Attendance", icon: ClipboardCheck },
  { name: "Examinations", icon: FileText },
  { name: "Results", icon: BarChart3 },
  { name: "Timetable", icon: CalendarDays },
  { name: "Fees", icon: CreditCard },
  { name: "Reports", icon: BarChart3 },
  { name: "Notifications", icon: Bell },
  { name: "Settings", icon: Settings },
];

const emptyStudent = {
  name: "",
  roll_number: "",
  email: "",
  phone: "",
  gender: "Male",
  course: "",
  year: "1",
  address: "",
};

const emptyTeacher = {
  name: "",
  employee_id: "",
  email: "",
  phone: "",
  gender: "Male",
  department: "",
  qualification: "",
  experience: "0",
  joining_date: "",
  address: "",
};

const initialCourses = [
  {
    id: 1,
    name: "Computer Science",
    code: "CS101",
    duration: "4 Years",
    department: "CSE",
  },
  {
    id: 2,
    name: "Information Technology",
    code: "IT101",
    duration: "4 Years",
    department: "IT",
  },
  {
    id: 3,
    name: "Business Administration",
    code: "MBA101",
    duration: "2 Years",
    department: "Management",
  },
];

const initialAttendance = [
  {
    id: 1,
    student: "Sample Student",
    date: new Date().toISOString().slice(0, 10),
    status: "Present",
  },
];

const initialExams = [
  {
    id: 1,
    name: "Mid Term Examination",
    subject: "Computer Science",
    date: "2026-12-20",
  },
];

const initialResults = [
  {
    id: 1,
    student: "Sample Student",
    subject: "Mathematics",
    marks: 85,
    total: 100,
  },
];

const initialTimetable = [
  {
    id: 1,
    day: "Monday",
    subject: "Mathematics",
    time: "09:00 - 10:00",
    room: "Room 101",
  },
];

const initialFees = [
  {
    id: 1,
    student: "Sample Student",
    amount: 25000,
    status: "Pending",
    date: "2026-12-12",
  },
];

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function PageHeading({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function PrimaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
    >
      {children}
    </button>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    green: "bg-green-100 text-green-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-800">{value}</h2>
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

function SearchBox({ value, onChange, placeholder = "Search..." }) {
  return (
    <div className="relative w-full sm:max-w-md">
      <Search
        size={18}
        className="absolute left-3 top-3 text-slate-400"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
      />
    </div>
  );
}

function StatusBadge({ status }) {
  const good = ["Present", "Paid", "Pass", "Active"];

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        good.includes(status)
          ? "bg-green-100 text-green-700"
          : "bg-orange-100 text-orange-700"
      }`}
    >
      {status}
    </span>
  );
}

function EmptyState({ message }) {
  return (
    <div className="py-12 text-center text-sm text-slate-500">
      {message}
    </div>
  );
}

// --------------------------------------------------
// DATA TABLE
// --------------------------------------------------

function DataTable({ columns, rows, onEdit, onDelete }) {
  if (!rows.length) {
    return <EmptyState message="No records found." />;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px] text-left text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-4 font-semibold">
                {column.label}
              </th>
            ))}
            <th className="px-4 py-4">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-4 text-slate-700">
                  {column.render
                    ? column.render(row)
                    : row[column.key] ?? "-"}
                </td>
              ))}

              <td className="px-4 py-4">
                <div className="flex gap-3">
                  <button
                    onClick={() => onEdit(row)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit"
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    onClick={() => onDelete(row.id)}
                    className="text-red-500 hover:text-red-700"
                    title="Delete"
                  >
                    <Trash2 size={17} />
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

// --------------------------------------------------
// FORM MODAL
// --------------------------------------------------

function RecordModal({
  title,
  fields,
  form,
  setForm,
  onClose,
  onSubmit,
  saving,
}) {
  const update = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
      <div className="my-5 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-lg font-bold text-slate-800">{title}</h2>
          <button onClick={onClose} className="text-slate-500">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <label
                key={field.name}
                className={`block ${field.full ? "sm:col-span-2" : ""}`}
              >
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  {field.label}
                </span>

                {field.type === "select" ? (
                  <select
                    required={field.required !== false}
                    name={field.name}
                    value={form[field.name] ?? ""}
                    onChange={update}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                  >
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    required={field.required !== false}
                    name={field.name}
                    value={form[field.name] ?? ""}
                    onChange={update}
                    rows={3}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                  />
                ) : (
                  <input
                    required={field.required !== false}
                    min={field.type === "number" ? "0" : undefined}
                    type={field.type || "text"}
                    name={field.name}
                    value={form[field.name] ?? ""}
                    onChange={update}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                  />
                )}
              </label>
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-5 py-2.5 text-sm"
            >
              Cancel
            </button>

            <button
              disabled={saving}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// --------------------------------------------------
// MAIN APP
// --------------------------------------------------

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("token"))
  );
  const [showRegister, setShowRegister] = useState(false);

  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyStudent);

  const [teacherModalOpen, setTeacherModalOpen] = useState(false);
  const [editingTeacherId, setEditingTeacherId] = useState(null);
  const [teacherForm, setTeacherForm] = useState(emptyTeacher);

  // Other module frontend state
  const [courses, setCourses] = useState(initialCourses);
  const [attendance, setAttendance] = useState(initialAttendance);
  const [exams, setExams] = useState(initialExams);
  const [results, setResults] = useState(initialResults);
  const [timetable, setTimetable] = useState(initialTimetable);
  const [fees, setFees] = useState(initialFees);

  const [genericModal, setGenericModal] = useState(false);
  const [genericForm, setGenericForm] = useState({});
  const [genericEditingId, setGenericEditingId] = useState(null);

  // ---------------- AUTHENTICATION ----------------

  const handleLogin = (data) => {
    if (data?.token) {
      localStorage.setItem("token", data.token);
    }
    if (data?.username) {
      localStorage.setItem("username", data.username);
    }

    setIsAuthenticated(Boolean(data?.token || localStorage.getItem("token")));
    setShowRegister(false);
    setActivePage("Dashboard");
    setMessage("Login successful.");
    setError("");
  };

  const handleLogout = async () => {
    try {
      if (localStorage.getItem("token")) {
        await API.post("logout/");
      }
    } catch (logoutError) {
      // Clear the local session even if the server logout request fails.
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      setIsAuthenticated(false);
      setShowRegister(false);
      setActivePage("Dashboard");
      setStudents([]);
      setTeachers([]);
      setMessage("");
      setError("");
      setSearch("");
    }
  };

  // ---------------- API ----------------

  const fetchStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await API.get("students/");
      const data = response.data;
      setStudents(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load students. Check Django server and API."
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchTeachers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await API.get("teachers/");
      const data = response.data;
      setTeachers(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load teachers. Check Django server and API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    if (activePage === "Dashboard" || activePage === "Students") {
      fetchStudents();
    }

    if (activePage === "Dashboard" || activePage === "Teachers") {
      fetchTeachers();
    }
  }, [activePage, isAuthenticated]);

  // ---------------- STUDENT CRUD ----------------

  const openStudentAdd = () => {
    setForm(emptyStudent);
    setEditingId(null);
    setModalOpen(true);
  };

  const openStudentEdit = (student) => {
    setForm({
      name: student.name || "",
      roll_number: student.roll_number || "",
      email: student.email || "",
      phone: student.phone || "",
      gender: student.gender || "Male",
      course: student.course || "",
      year: String(student.year ?? 1),
      address: student.address || "",
    });

    setEditingId(student.id);
    setModalOpen(true);
  };

  const saveStudent = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      year: Number(form.year),
    };

    try {
      if (editingId) {
        await API.put(`students/${editingId}/`, payload);
        setMessage("Student updated successfully.");
      } else {
        await API.post("students/", payload);
        setMessage("Student added successfully.");
      }

      setModalOpen(false);
      setEditingId(null);
      setForm(emptyStudent);
      await fetchStudents();
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await API.delete(`students/${id}/`);
      setMessage("Student deleted successfully.");
      await fetchStudents();
    } catch (err) {
      setError(formatApiError(err));
    }
  };

  // ---------------- TEACHER CRUD ----------------

  const openTeacherAdd = () => {
    setTeacherForm(emptyTeacher);
    setEditingTeacherId(null);
    setTeacherModalOpen(true);
  };

  const openTeacherEdit = (teacher) => {
    setTeacherForm({
      name: teacher.name || "",
      employee_id: teacher.employee_id || "",
      email: teacher.email || "",
      phone: teacher.phone || "",
      gender: teacher.gender || "Male",
      department: teacher.department || "",
      qualification: teacher.qualification || "",
      experience: String(teacher.experience ?? 0),
      joining_date: teacher.joining_date || "",
      address: teacher.address || "",
    });

    setEditingTeacherId(teacher.id);
    setTeacherModalOpen(true);
  };

  const saveTeacher = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...teacherForm,
      experience: Number(teacherForm.experience),
    };

    try {
      if (editingTeacherId) {
        await API.put(`teachers/${editingTeacherId}/`, payload);
        setMessage("Teacher updated successfully.");
      } else {
        await API.post("teachers/", payload);
        setMessage("Teacher added successfully.");
      }

      setTeacherModalOpen(false);
      setEditingTeacherId(null);
      setTeacherForm(emptyTeacher);
      await fetchTeachers();
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const deleteTeacher = async (id) => {
    if (!window.confirm("Are you sure you want to delete this teacher?")) {
      return;
    }

    try {
      await API.delete(`teachers/${id}/`);
      setMessage("Teacher deleted successfully.");
      await fetchTeachers();
    } catch (err) {
      setError(formatApiError(err));
    }
  };

  // ---------------- SEARCH ----------------

  const filteredStudents = useMemo(() => {
    const query = search.toLowerCase();

    return students.filter((student) =>
      [
        student.name,
        student.roll_number,
        student.email,
        student.course,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [students, search]);

  const filteredTeachers = useMemo(() => {
    const query = search.toLowerCase();

    return teachers.filter((teacher) =>
      [
        teacher.name,
        teacher.employee_id,
        teacher.email,
        teacher.department,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [teachers, search]);

  // ---------------- GENERIC MODULES ----------------

  const moduleConfig = {
    Courses: {
      title: "Courses",
      description: "Manage college courses and departments.",
      records: courses,
      setRecords: setCourses,
      fields: [
        { name: "name", label: "Course Name" },
        { name: "code", label: "Course Code" },
        { name: "duration", label: "Duration" },
        { name: "department", label: "Department" },
      ],
      columns: [
        { key: "name", label: "Course Name" },
        { key: "code", label: "Course Code" },
        { key: "duration", label: "Duration" },
        { key: "department", label: "Department" },
      ],
    },
    Attendance: {
      title: "Attendance",
      description: "Record and monitor student attendance.",
      records: attendance,
      setRecords: setAttendance,
      fields: [
        { name: "student", label: "Student Name" },
        { name: "date", label: "Date", type: "date" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["Present", "Absent"],
        },
      ],
      columns: [
        { key: "student", label: "Student" },
        { key: "date", label: "Date" },
        {
          key: "status",
          label: "Status",
          render: (row) => <StatusBadge status={row.status} />,
        },
      ],
    },
    Examinations: {
      title: "Examinations",
      description: "Schedule and manage examinations.",
      records: exams,
      setRecords: setExams,
      fields: [
        { name: "name", label: "Examination Name" },
        { name: "subject", label: "Subject" },
        { name: "date", label: "Exam Date", type: "date" },
      ],
      columns: [
        { key: "name", label: "Examination" },
        { key: "subject", label: "Subject" },
        { key: "date", label: "Date" },
      ],
    },
    Results: {
      title: "Results",
      description: "Manage examination marks and grades.",
      records: results,
      setRecords: setResults,
      fields: [
        { name: "student", label: "Student Name" },
        { name: "subject", label: "Subject" },
        { name: "marks", label: "Marks Obtained", type: "number" },
        { name: "total", label: "Total Marks", type: "number" },
      ],
      columns: [
        { key: "student", label: "Student" },
        { key: "subject", label: "Subject" },
        { key: "marks", label: "Marks" },
        { key: "total", label: "Total" },
      ],
    },
    Timetable: {
      title: "Timetable",
      description: "Manage weekly class schedules.",
      records: timetable,
      setRecords: setTimetable,
      fields: [
        {
          name: "day",
          label: "Day",
          type: "select",
          options: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
        },
        { name: "subject", label: "Subject" },
        { name: "time", label: "Time" },
        { name: "room", label: "Room" },
      ],
      columns: [
        { key: "day", label: "Day" },
        { key: "subject", label: "Subject" },
        { key: "time", label: "Time" },
        { key: "room", label: "Room" },
      ],
    },
    Fees: {
      title: "Fees Management",
      description: "Track student fees and payment status.",
      records: fees,
      setRecords: setFees,
      fields: [
        { name: "student", label: "Student Name" },
        { name: "amount", label: "Amount", type: "number" },
        {
          name: "status",
          label: "Payment Status",
          type: "select",
          options: ["Paid", "Pending"],
        },
        { name: "date", label: "Payment Date", type: "date" },
      ],
      columns: [
        { key: "student", label: "Student" },
        { key: "amount", label: "Amount (₹)" },
        {
          key: "status",
          label: "Status",
          render: (row) => <StatusBadge status={row.status} />,
        },
        { key: "date", label: "Date" },
      ],
    },
  };

  const openGenericAdd = () => {
    const config = moduleConfig[activePage];
    const initial = {};

    config.fields.forEach((field) => {
      initial[field.name] =
        field.type === "select"
          ? field.options[0]
          : field.type === "date"
            ? new Date().toISOString().slice(0, 10)
            : field.type === "number"
              ? "0"
              : "";
    });

    setGenericForm(initial);
    setGenericEditingId(null);
    setGenericModal(true);
  };

  const openGenericEdit = (record) => {
    setGenericForm({ ...record });
    setGenericEditingId(record.id);
    setGenericModal(true);
  };

  const saveGeneric = (e) => {
    e.preventDefault();

    const config = moduleConfig[activePage];
    const newRecord = {
      ...genericForm,
      id: genericEditingId || Date.now(),
    };

    if (genericEditingId) {
      config.setRecords((previous) =>
        previous.map((record) =>
          record.id === genericEditingId ? newRecord : record
        )
      );
      setMessage("Record updated in this session.");
    } else {
      config.setRecords((previous) => [...previous, newRecord]);
      setMessage("Record added in this session.");
    }

    setGenericModal(false);
  };

  const deleteGeneric = (id) => {
    if (!window.confirm("Delete this record?")) return;

    const config = moduleConfig[activePage];

    config.setRecords((previous) =>
      previous.filter((record) => record.id !== id)
    );

    setMessage("Record deleted from this session.");
  };

  // ---------------- DASHBOARD ----------------

  const uniqueCourses = new Set(
    students.map((student) => student.course).filter(Boolean)
  ).size;

  // ---------------- RENDER ----------------

  const activeIcon =
    navigation.find((item) => item.name === activePage)?.icon ||
    LayoutDashboard;

  const ActiveIcon = activeIcon;

  if (!isAuthenticated) {
    return showRegister ? (
      <Register
        onRegister={() => setShowRegister(false)}
        onLogin={handleLogin}
      />
    ) : (
      <Login
        onLogin={handleLogin}
        onRegister={() => setShowRegister(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-slate-950 text-white transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-800 px-6">
          <div>
            <h1 className="text-xl font-bold">
              College<span className="text-blue-400">Hub</span>
            </h1>
            <p className="text-xs text-slate-400">Management System</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="h-[calc(100vh-100px)] space-y-1 overflow-y-auto p-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  setSearch("");
                  setMessage("");
                  setError("");
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
                {active && (
                  <ChevronRight size={16} className="ml-auto" />
                )}
              </button>
            );
          })}

          <div className="mt-8 border-t border-slate-800 pt-4">
            <button
              onClick={() => {
                setActivePage("Dashboard");
                setSidebarOpen(false);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-400 hover:bg-slate-800"
            >
              <LogOut size={18} />
              Back to Dashboard
            </button>
          </div>
        </nav>
      </aside>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      {/* MAIN AREA */}
      <main className="min-h-screen lg:ml-64">

        {/* TOP BAR */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="font-semibold text-slate-800">
                {activePage}
              </h2>
              <p className="text-xs text-slate-500">
                College Administration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActivePage("Notifications")}
              className="relative rounded-full p-2 hover:bg-slate-100"
            >
              <Bell size={21} />
            </button>

            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <UserRound size={19} />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">
                  {localStorage.getItem("username") || "Administrator"}
                </p>
                <p className="text-xs text-slate-500">Admin</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-red-600"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-8">

          {/* ALERTS */}
          {message && (
            <div className="mb-5 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              <span className="flex items-center gap-2">
                <CheckCircle size={18} />
                {message}
              </span>
              <button onClick={() => setMessage("")}>
                <X size={17} />
              </button>
            </div>
          )}

          {error && (
            <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <span className="flex items-center gap-2">
                <AlertCircle size={18} />
                {error}
              </span>
              <button onClick={() => setError("")}>
                <X size={17} />
              </button>
            </div>
          )}

          {/* DASHBOARD */}
          {activePage === "Dashboard" && (
            <>
              <PageHeading
                title="Dashboard Overview"
                subtitle="Welcome to your college management dashboard."
                action={
                  <button
                    onClick={() => {
                      fetchStudents();
                      fetchTeachers();
                    }}
                    className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-sm hover:bg-slate-50"
                  >
                    <RefreshCw size={16} /> Refresh
                  </button>
                }
              />

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total Students"
                  value={students.length}
                  description="Registered students"
                  icon={Users}
                  color="blue"
                />
                <StatCard
                  title="Total Teachers"
                  value={teachers.length}
                  description="Registered teachers"
                  icon={GraduationCap}
                  color="purple"
                />
                <StatCard
                  title="Total Courses"
                  value={uniqueCourses}
                  description="Courses from student records"
                  icon={BookOpen}
                  color="green"
                />
                <StatCard
                  title="Pending Fees"
                  value={fees.filter((fee) => fee.status === "Pending").length}
                  description="Local demo records"
                  icon={CreditCard}
                  color="orange"
                />
              </div>

              <div className="mt-8 grid gap-6 xl:grid-cols-3">
                <section className="rounded-xl border bg-white p-5 shadow-sm xl:col-span-2">
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-bold">Recent Students</h2>
                    <button
                      onClick={() => setActivePage("Students")}
                      className="text-sm font-semibold text-blue-600"
                    >
                      View all
                    </button>
                  </div>

                  <DataTable
                    columns={[
                      { key: "roll_number", label: "Roll Number" },
                      { key: "name", label: "Student Name" },
                      { key: "course", label: "Course" },
                      { key: "year", label: "Year" },
                    ]}
                    rows={students.slice(0, 5)}
                    onEdit={openStudentEdit}
                    onDelete={deleteStudent}
                  />
                </section>

                <section className="rounded-xl border bg-white p-5 shadow-sm">
                  <h2 className="mb-5 font-bold">Quick Actions</h2>

                  {[
                    ["Add Student", Users, "Students"],
                    ["Add Teacher", GraduationCap, "Teachers"],
                    ["Manage Courses", BookOpen, "Courses"],
                    ["Mark Attendance", ClipboardCheck, "Attendance"],
                  ].map(([label, Icon, page]) => (
                    <button
                      key={label}
                      onClick={() => {
                        setActivePage(page);
                        setSearch("");
                      }}
                      className="mb-3 flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm hover:bg-slate-50"
                    >
                      <Icon size={19} className="text-blue-600" />
                      {label}
                      <ChevronRight
                        size={16}
                        className="ml-auto text-slate-400"
                      />
                    </button>
                  ))}
                </section>
              </div>
            </>
          )}

          {/* STUDENTS */}
          {activePage === "Students" && (
            <>
              <PageHeading
                title="Student Management"
                subtitle="Manage student admission and academic information."
                action={
                  <PrimaryButton onClick={openStudentAdd}>
                    <Plus size={17} /> Add Student
                  </PrimaryButton>
                }
              />

              <section className="rounded-xl border bg-white p-5 shadow-sm">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <SearchBox
                    value={search}
                    onChange={setSearch}
                    placeholder="Search name, roll number, email or course..."
                  />
                  <button
                    onClick={fetchStudents}
                    className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm hover:bg-slate-50"
                  >
                    <RefreshCw size={16} /> Refresh
                  </button>
                </div>

                {loading ? (
                  <EmptyState message="Loading students..." />
                ) : (
                  <DataTable
                    columns={[
                      { key: "roll_number", label: "Roll Number" },
                      { key: "name", label: "Student Name" },
                      { key: "email", label: "Email" },
                      { key: "phone", label: "Phone" },
                      { key: "course", label: "Course" },
                      { key: "year", label: "Year" },
                    ]}
                    rows={filteredStudents}
                    onEdit={openStudentEdit}
                    onDelete={deleteStudent}
                  />
                )}
              </section>
            </>
          )}

          {/* TEACHERS */}
          {activePage === "Teachers" && (
            <>
              <PageHeading
                title="Teacher Management"
                subtitle="Manage teaching staff and employee information."
                action={
                  <PrimaryButton onClick={openTeacherAdd}>
                    <Plus size={17} /> Add Teacher
                  </PrimaryButton>
                }
              />

              <section className="rounded-xl border bg-white p-5 shadow-sm">
                <div className="mb-5 flex flex-wrap justify-between gap-3">
                  <SearchBox
                    value={search}
                    onChange={setSearch}
                    placeholder="Search teacher, employee ID or department..."
                  />
                  <button
                    onClick={fetchTeachers}
                    className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm"
                  >
                    <RefreshCw size={16} /> Refresh
                  </button>
                </div>

                {loading ? (
                  <EmptyState message="Loading teachers..." />
                ) : (
                  <DataTable
                    columns={[
                      { key: "employee_id", label: "Employee ID" },
                      { key: "name", label: "Teacher Name" },
                      { key: "email", label: "Email" },
                      { key: "department", label: "Department" },
                      { key: "qualification", label: "Qualification" },
                      {
                        key: "experience",
                        label: "Experience",
                        render: (row) => `${row.experience} years`,
                      },
                    ]}
                    rows={filteredTeachers}
                    onEdit={openTeacherEdit}
                    onDelete={deleteTeacher}
                  />
                )}
              </section>
            </>
          )}

          {/* GENERIC MODULES */}
          {moduleConfig[activePage] && (
            <>
              <PageHeading
                title={moduleConfig[activePage].title}
                subtitle={moduleConfig[activePage].description}
                action={
                  <PrimaryButton onClick={openGenericAdd}>
                    <Plus size={17} /> Add Record
                  </PrimaryButton>
                }
              />

              <section className="rounded-xl border bg-white p-5 shadow-sm">
                <DataTable
                  columns={moduleConfig[activePage].columns}
                  rows={moduleConfig[activePage].records}
                  onEdit={openGenericEdit}
                  onDelete={deleteGeneric}
                />

                <p className="mt-5 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                  These module records are currently stored in frontend memory.
                  They will reset when the page is refreshed. Django database
                  integration is required for permanent storage.
                </p>
              </section>
            </>
          )}

          {/* REPORTS */}
          {activePage === "Reports" && (
            <>
              <PageHeading
                title="Reports"
                subtitle="View and export basic college records."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <StatCard
                  title="Students"
                  value={students.length}
                  description="Total student records"
                  icon={Users}
                  color="blue"
                />
                <StatCard
                  title="Teachers"
                  value={teachers.length}
                  description="Total teacher records"
                  icon={GraduationCap}
                  color="purple"
                />
              </div>

              <section className="mt-6 rounded-xl border bg-white p-5">
                <h2 className="mb-4 font-bold">Export Student Report</h2>
                <button
                  onClick={() => exportCSV(students, "students-report.csv")}
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm text-white"
                >
                  <Download size={17} /> Download CSV
                </button>
              </section>
            </>
          )}

          {/* NOTIFICATIONS */}
          {activePage === "Notifications" && (
            <>
              <PageHeading
                title="Notifications"
                subtitle="College system notifications."
              />
              <section className="rounded-xl border bg-white p-6">
                <div className="flex items-center gap-3 border-b py-4">
                  <Bell className="text-blue-600" />
                  <div>
                    <p className="font-semibold">Welcome to CollegeHub</p>
                    <p className="text-sm text-slate-500">
                      Your dashboard is ready.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 py-4">
                  <Clock className="text-orange-500" />
                  <div>
                    <p className="font-semibold">Module setup</p>
                    <p className="text-sm text-slate-500">
                      Complete the database integration for the remaining
                      modules.
                    </p>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* SETTINGS */}
          {activePage === "Settings" && (
            <>
              <PageHeading
                title="Settings"
                subtitle="College administration settings."
              />
              <section className="max-w-2xl rounded-xl border bg-white p-6">
                <h2 className="mb-4 font-bold">Application Information</h2>
                <div className="space-y-4 text-sm">
                  <p>
                    <strong>Application:</strong> CollegeHub Student Management
                    System
                  </p>
                  <p>
                    <strong>Frontend:</strong> React + Tailwind CSS
                  </p>
                  <p>
                    <strong>Backend:</strong> Django REST Framework
                  </p>
                  <p>
                    <strong>Database:</strong> MySQL
                  </p>
                  <p>
                    <strong>API:</strong> http://127.0.0.1:8000/api/
                  </p>
                </div>
              </section>
            </>
          )}

        </div>
      </main>

      {/* STUDENT MODAL */}
      {modalOpen && (
        <RecordModal
          title={editingId ? "Edit Student" : "Add New Student"}
          fields={[
            { name: "name", label: "Full Name" },
            { name: "roll_number", label: "Roll Number" },
            { name: "email", label: "Email", type: "email" },
            { name: "phone", label: "Phone", type: "tel" },
            {
              name: "gender",
              label: "Gender",
              type: "select",
              options: ["Male", "Female", "Other"],
            },
            { name: "course", label: "Course" },
            { name: "year", label: "Year", type: "number" },
            {
              name: "address",
              label: "Address",
              type: "textarea",
              full: true,
            },
          ]}
          form={form}
          setForm={setForm}
          onClose={() => setModalOpen(false)}
          onSubmit={saveStudent}
          saving={saving}
        />
      )}

      {/* TEACHER MODAL */}
      {teacherModalOpen && (
        <RecordModal
          title={editingTeacherId ? "Edit Teacher" : "Add New Teacher"}
          fields={[
            { name: "name", label: "Full Name" },
            { name: "employee_id", label: "Employee ID" },
            { name: "email", label: "Email", type: "email" },
            { name: "phone", label: "Phone", type: "tel" },
            {
              name: "gender",
              label: "Gender",
              type: "select",
              options: ["Male", "Female", "Other"],
            },
            { name: "department", label: "Department" },
            { name: "qualification", label: "Qualification" },
            {
              name: "experience",
              label: "Experience (years)",
              type: "number",
            },
            { name: "joining_date", label: "Joining Date", type: "date" },
            {
              name: "address",
              label: "Address",
              type: "textarea",
              full: true,
            },
          ]}
          form={teacherForm}
          setForm={setTeacherForm}
          onClose={() => setTeacherModalOpen(false)}
          onSubmit={saveTeacher}
          saving={saving}
        />
      )}

      {/* OTHER MODULE MODAL */}
      {genericModal && moduleConfig[activePage] && (
        <RecordModal
          title={`${genericEditingId ? "Edit" : "Add"} ${activePage} Record`}
          fields={moduleConfig[activePage].fields}
          form={genericForm}
          setForm={setGenericForm}
          onClose={() => setGenericModal(false)}
          onSubmit={saveGeneric}
          saving={false}
        />
      )}
    </div>
  );
}

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function formatApiError(error) {
  const data = error.response?.data;

  if (!data) {
    return "Unable to connect to Django. Check that the backend is running.";
  }

  if (typeof data === "string") return data;

  return Object.entries(data)
    .map(([key, value]) => {
      const message = Array.isArray(value) ? value.join(", ") : String(value);
      return `${key}: ${message}`;
    })
    .join(" | ");
}

function exportCSV(rows, filename) {
  if (!rows.length) {
    window.alert("No records available to export.");
    return;
  }

  const headers = Object.keys(rows[0]);

  const csv = [
    headers.join(","),
    ...rows.map((row) =>
      headers
        .map((header) =>
          `"${String(row[header] ?? "").replaceAll('"', '""')}"`
        )
        .join(",")
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}