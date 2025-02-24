// TODO 恢复原来代码
import { useEffect } from "react";
import { signIn } from "next-auth/react";

export default function SignIn() {
  useEffect(() => {
    signIn("keycloak", {
      callbackUrl: "/collection",
    });
  }, []);

  return <div>Redirecting to HKU portal login...</div>;
}

// import { useEffect } from "react";
// import { signIn } from "next-auth/react";

// export default function SignIn() {
//   const handleTestLogin = async () => {
//     await signIn("keycloak", {
//       callbackUrl: "/collection",
//     });
//   };

//   // 仅在生产环境下自动重定向
//   useEffect(() => {
//     if (process.env.NODE_ENV === "production") {
//       signIn("keycloak", {
//         callbackUrl: "/collection",
//       });
//     }
//   }, []);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-900">
//       <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center">
//         <h1 className="text-2xl text-white mb-6">HKU Web Catalog Login</h1>
//         {process.env.NODE_ENV === "development" && (
//           <button
//             onClick={handleTestLogin}
//             className="bg-teal-600 text-white px-6 py-3 rounded-lg transition-all duration-200 hover:bg-teal-500 hover:shadow-lg"
//           >
//             Test Login with Keycloak
//           </button>
//         )}
//         <div className="mt-4 text-gray-400 text-sm">
//           {process.env.NODE_ENV === "development"
//             ? "Development Mode - Test Login Enabled"
//             : "Redirecting to HKU portal login..."}
//         </div>
//       </div>
//     </div>
//   );
// }
