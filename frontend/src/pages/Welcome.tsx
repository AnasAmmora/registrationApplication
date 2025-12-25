import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button"; 
import { useTitle } from "@/hooks/useTitle";

export default function WelcomePage() {

  useTitle("Welcome");

  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    setIsLoggedIn(!!user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-blue-600">MyApp</div>
            <div className="flex gap-4">
              {isLoggedIn ? (
                <>
                  <Link to="/profile">
                    <Button variant="outline">الملف الشخصي</Button>
                  </Link>
                  <Button
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    تسجيل الخروج
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="outline">تسجيل الدخول</Button>
                  </Link>
                  <Link to="/register">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      إنشاء حساب
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-6">
            أهلا بك في MyApp
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            تطبيق بسيط وسهل الاستخدام لإدارة حسابك الشخصي. سجل الدخول أو أنشئ حساب جديد للبدء.
          </p>

          {!isLoggedIn ? (
            <div className="flex gap-4 justify-center">
              <Link to="/login">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                  تسجيل الدخول
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" className="px-8 py-6 text-lg bg-transparent">
                  إنشاء حساب جديد
                </Button>
              </Link>
            </div>
          ) : (
            <p className="text-lg text-green-600 dark:text-green-400">
              ✓ أنت مسجل دخول بنجاح
            </p>
          )}
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white dark:bg-slate-700 p-8 rounded-lg shadow">
            <div className="text-3xl mb-4">🔐</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              آمن وموثوق
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              حماية بيانات المستخدم بأعلى معايير الأمان
            </p>
          </div>
          <div className="bg-white dark:bg-slate-700 p-8 rounded-lg shadow">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              سريع وخفيف
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              تطبيق سريع الأداء وخفيف الحجم
            </p>
          </div>
          <div className="bg-white dark:bg-slate-700 p-8 rounded-lg shadow">
            <div className="text-3xl mb-4">👤</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              سهل الاستخدام
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              واجهة بسيطة وسهلة التنقل فيها
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
