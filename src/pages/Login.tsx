// import { useState } from "react";
// import reactLogo from "../assets/react.svg";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loggedIn, setLoggedIn] = useState(false);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (email === "diego@example.com" && password === "123456") {
//       setLoggedIn(true);
//       setError("");
//       localStorage.setItem("user", email);
//     } else {
//       setError("Email o contraseña incorrectos");
//     }
//   };

//   if (loggedIn) {
//     return (
//       <div className="flex flex-col items-center justify-center bg-[#282c34] text-white">
//         <div className="flex space-x-4 mb-6">
//           <img src={reactLogo} className="w-12 h-12" alt="React logo" />
//         </div>
//         <h1 className="text-3xl font-bold">¡Bienvenido, {email}!</h1>
//       </div>
//     );
//   }

//   return (
//     <div className="flex items-center justify-center bg-[#282c34]">
//         <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm md:max-w-md lg:max-w-lg flex flex-col items-center"
//         >
//             <div className="flex space-x-4 mb-6">
//                 <img src={reactLogo} className="w-12 h-12" alt="React logo" />
//             </div>
//             <h1 className="text-2xl font-bold mb-4 text-gray-800">Iniciar sesión</h1>
//             <input
//                 type="email"
//                 placeholder="Email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="border border-black/20 rounded w-full p-2 mb-3 shadow-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"            />
//             <input
//                 type="password"
//                 placeholder="Contraseña"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="border border-black/20 rounded w-full p-2 mb-3 shadow-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"            />
//             {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
//             <button
//                 type="submit"
//                 className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition-colors"
//             >
//                 Entrar
//             </button>
//         </form>
//     </div>
//   );
// }

import { supabase } from "@/lib/supabaseClient"

async function login(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  } catch (err) {
    console.error(err);
    return null;
  }
}

