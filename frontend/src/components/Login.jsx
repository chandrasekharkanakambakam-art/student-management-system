// import React, { useState } from "react";
// import API from "../services/api";

// export default function Login({ onLogin, onRegister }) {
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//   });

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await API.post("login/", formData);

//       if (!response.data?.token) {
//         throw new Error("Login response does not contain an authentication token.");
//       }

//       localStorage.setItem("token", response.data.token);
//       localStorage.setItem("username", response.data.username);

//       onLogin(response.data);
//     } catch (err) {
//       const data = err.response?.data;

//       setError(
//         data?.error ||
//         data?.detail ||
//         err.message ||
//         "Unable to login. Check your Django server."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
//       <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
//         <div className="mb-7 text-center">
//           <h1 className="text-3xl font-bold text-blue-700">
//             Student Management
//           </h1>
//           <p className="mt-2 text-gray-500">
//             Sign in to your account
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div>
//             <label className="mb-2 block font-medium text-gray-700">
//               Username
//             </label>
//             <input
//               type="text"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               placeholder="Enter username"
//               autoComplete="username"
//               required
//               className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
//             />
//           </div>

//           <div>
//             <label className="mb-2 block font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Enter password"
//               autoComplete="current-password"
//               required
//               className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
//             />
//           </div>

//           {error && (
//             <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
//               {error}
//             </p>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
//           >
//             {loading ? "Signing in..." : "Login"}
//           </button>
//         </form>

//         <p className="mt-6 text-center text-gray-600">
//           Don't have an account?{" "}
//           <button
//             type="button"
//             onClick={onRegister}
//             className="font-semibold text-blue-600 hover:underline"
//           >
//             Register
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";
import API from "../services/api";

export default function Login({ onLogin, onRegister }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("login/", formData);

      const token = response.data?.token;

      if (!token) {
        throw new Error("Authentication token not received.");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("username", formData.username);

      onLogin({
        token,
        username: formData.username,
      });

    } catch (err) {
      console.error("Login error:", err.response?.data || err);

      setError(
        err.response?.data?.non_field_errors?.[0] ||
        err.response?.data?.detail ||
        err.response?.data?.error ||
        "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold text-blue-700">
            Student Management
          </h1>
          <p className="mt-2 text-gray-500">
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  username: e.target.value,
                })
              }
              placeholder="Enter username"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
              placeholder="Enter password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onRegister}
            className="font-semibold text-blue-600 hover:underline"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
}
