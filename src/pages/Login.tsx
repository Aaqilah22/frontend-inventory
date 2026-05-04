// src/pages/Login.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Monitor, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Login sementara untuk frontend saja
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("isLogin", "true");
      toast.success("Login berhasil");
      navigate("/");
    } else {
      toast.error("Username atau password salah");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        
        <section className="hidden md:flex flex-col justify-between bg-blue-700 text-white p-10">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
              <Monitor className="w-8 h-8" />
            </div>

            <h1 className="text-3xl font-bold leading-tight">
              Sistem Inventaris Lab Komputer
            </h1>

            <p className="mt-4 text-blue-100 leading-relaxed">
              Kelola data barang, kondisi perangkat, lokasi, dan laporan inventaris secara lebih mudah dan terstruktur.
            </p>
          </div>

          <div className="text-sm text-blue-100">
            © 2026 Inventory Management System
          </div>
        </section>

        <section className="p-8 md:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">
              Login Admin
            </h2>
            <p className="text-slate-500 mt-2">
              Masukkan akun untuk mengakses dashboard inventaris.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Username
              </label>
              <div className="relative mt-2">
                <User className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative mt-2">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="pl-10"
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-11">
              Masuk
            </Button>
          </form>

        </section>
      </div>
    </main>
  );
};

export default Login;