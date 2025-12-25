import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button"; 
import { Card } from "@/components/ui/card"; 
import { useAuth } from "@/context/Auth";
import { useTitle } from "@/hooks/useTitle";

interface User {
  email: string;
  name?: string;
}

export default function ProfilePage() {

  useTitle("Profile");

  const navigate = useNavigate();
  const { logout } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userJson = localStorage.getItem("currentUser");
    if (!userJson) {
      navigate("/login");
    } else {
      setUser(JSON.parse(userJson));
      setLoading(false);
    }
  }, [navigate]);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <p className="text-xl text-slate-600 dark:text-slate-400">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/">
              <div className="text-2xl font-bold text-blue-600 cursor-pointer">MyApp</div>
            </Link>
            <Button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white">
              Log out
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div>
            <Card className="p-8 text-center">
              <div className="w-24 h-24 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                {user.name ? user.name.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : "?")}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{user.name || "User"}</h2>
              <p className="text-slate-600 dark:text-slate-400">{user.email}</p>
            </Card>
          </div>

          {/* Main Profile Info */}
          <div className="md:col-span-2">
            <Card className="p-8">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Profile</h1>

              <div className="space-y-6">
                <div className="border-b dark:border-slate-700 pb-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Personal Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                       full name
                      </label>
                      <p className="text-lg text-slate-900 dark:text-white">{user.name || "Not available"}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                        Email
                      </label>
                      <p className="text-lg text-slate-900 dark:text-white">{user.email}</p>
                    </div>
                  </div>
                </div>

                <div className="border-b dark:border-slate-700 pb-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Actions</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      Update Password
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      Update Personal Information
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Account</h3>
                  <Button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white">
                    Log out
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
