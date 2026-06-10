import { lazy, Suspense, useEffect, useState } from "react";
import { AuthProvider, useAuth } from "./lib/auth";
import AuthPage from "./AuthPage";

const UserApp = lazy(() => import("./UserApp"));
const Admin = lazy(() => import("./Admin"));

function Loading() {
  return (
    <div className="grid min-h-screen place-items-center text-sm text-emerald-800">
      Memuat...
    </div>
  );
}

function Router() {
  const { user, loading } = useAuth();
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  if (loading) return <Loading />;
  if (!user) return <AuthPage />;

  const isAdmin = path.startsWith("/admin");
  // Block jamaah dari /admin
  if (isAdmin && !["admin", "super_admin", "finance", "marketing"].includes(user.role)) {
    window.history.replaceState({}, "", "/");
    return (
      <Suspense fallback={<Loading />}>
        <UserApp />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<Loading />}>
      {isAdmin ? <Admin /> : <UserApp />}
    </Suspense>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}
