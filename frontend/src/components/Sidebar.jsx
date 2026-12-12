import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  Wallet,
  ClipboardList,
  Award,
  CalendarDays,
  BarChart3,
  Bell,
  Settings,
  Menu,
  X,
  School,
} from "lucide-react";

const menuGroups = [
  {
    title: "MAIN",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "ACADEMIC MANAGEMENT",
    items: [
      { name: "Students", icon: Users },
      { name: "Teachers", icon: GraduationCap },
      { name: "Courses", icon: BookOpen },
      { name: "Attendance", icon: CalendarCheck },
      { name: "Examinations", icon: ClipboardList },
      { name: "Results & Grades", icon: Award },
      { name: "Timetable", icon: CalendarDays },
    ],
  },
  {
    title: "ADMINISTRATION",
    items: [
      { name: "Fees Management", icon: Wallet },
      { name: "Reports", icon: BarChart3 },
      { name: "Notifications", icon: Bell },
      { name: "Settings", icon: Settings },
    ],
  },
];

export default function Sidebar({ activePage, setActivePage, open, setOpen }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-950 text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-800 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2">
              <School size={25} />
            </div>
            <div>
              <h1 className="text-lg font-bold">EduManage</h1>
              <p className="text-xs text-slate-400">College Management</p>
            </div>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-slate-500">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const selected = activePage === item.name;

                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        setActivePage(item.name);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                        selected
                          ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-950/30"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <Icon size={19} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-5">
          <p className="text-xs text-slate-400">Student Management System</p>
          <p className="mt-1 text-xs text-slate-500">Version 1.0.0</p>
        </div>
      </aside>
    </>
  );
}

