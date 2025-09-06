import Link from "next/link";
import { useRouter } from "next/router";

export default function Header() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove token
    router.push("/login"); // redirect to login
  };

  return (
    <header className="bg-white shadow">
      <div className="max-w-5xl mx-auto p-4 flex items-center justify-between">
        <div className="font-bold max-sm:font-semibold">WeLink Parking</div>
        <nav className="flex gap-3 max-sm:gap-2 items-center">
          <Link href="/dashboard">
            <span className="text-sm hover:text-blue-500 cursor-pointer">
              Dashboard
            </span>
          </Link>
          <Link href="/tickets">
            <span className="text-sm hover:text-blue-500 cursor-pointer">
              Tickets
            </span>
          </Link>
          <Link href="/reports">
            <span className="text-sm hover:text-blue-500 cursor-pointer">
              Reports
            </span>
          </Link>
          <Link href="/admin">
            <span className="text-sm hover:text-blue-500 cursor-pointer">
              Admin
            </span>
          </Link>
          <button
            onClick={handleLogout}
            className="text-sm text-red-500 hover:text-red-700 ml-3"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
