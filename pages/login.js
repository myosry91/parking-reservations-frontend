import { useState } from "react";
import { useRouter } from "next/router";
import { Eye, EyeOff } from "lucide-react"; // تأكد تثبت lucide-react
import Header from "../components/Header";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_API_BASE + "/api/v1/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        }
      );
      if (!res.ok) throw new Error("Login failed");
      const data = await res.json();
      // store token locally
      localStorage.setItem("token", data.token || "demo-token");
      router.push("/dashboard");
    } catch (err) {
      alert("Login failed. Use demo credentials or check backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Header />
      <main className="max-w-md mx-auto p-6">
        <h2 className="text-xl font-semibold mb-4">Sign in</h2>
        <form
          onSubmit={submit}
          className="space-y-4 bg-white p-4 rounded shadow"
        >
          <div>
            <label className="block text-sm">User Name</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border p-2 rounded"
            />
          </div>
          <div className="relative">
            <label className="block text-sm">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-2 rounded pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-9 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <button
            disabled={loading}
            className="w-full py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Signing..." : "Sign in"}
          </button>
        </form>
      </main>
    </div>
  );
}
