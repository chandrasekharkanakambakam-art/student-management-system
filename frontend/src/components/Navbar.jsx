import React from "react";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
      <h1 className="text-xl font-bold text-blue-700">
        Student Management System
      </h1>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">Administrator</span>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
          A
        </div>
      </div>
    </header>
  );
}
