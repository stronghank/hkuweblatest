import { getProviders, signIn } from "next-auth/react";
import { useState } from "react";
import { ReactElement } from "react";
import Image from "next/image";
import { useRouter } from "next/router";

export default function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { callbackUrl } = router.query;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    
    console.log("username: ", username);
    console.log("password: ", password);

    try {

      const result = await signIn("credentials", {
        username,
        password,
        redirect: false,
        callbackUrl: (callbackUrl as string) || "/hkubwebcatalog"
      });

      console.log("SignIn result:", result); // 添加调试日志

      if (result?.error) {
        setError("用户名或密码错误");
      } else if (result?.ok) {
        router.push(result.url || "/hkubwebcatalog");
      }
    } catch (error) {
      setError("登录过程中发生错误，请重试");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="mb-8">
        <Image
          src={`${process.env.NEXT_PUBLIC_SUB_PATH}/assets/images/logo.png`}
          alt="Logo"
          width={200}
          height={60}
          priority
        />
      </div>

      <div className="bg-white/10 p-8 rounded-lg shadow-2xl backdrop-blur-sm w-full max-w-md">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          欢迎登录
        </h1>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500 text-red-100 rounded-md text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              用户名
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
              placeholder="请输入用户名"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              密码
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
              placeholder="请输入密码"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-lg text-white font-medium transition-all duration-200
              ${
                isLoading
                  ? "bg-blue-600/50 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 active:transform active:translate-y-0.5"
              }`}
          >
            {isLoading ? "登录中..." : "登录"}
          </button>
        </form>
      </div>
    </div>
  );
}
