"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { login, isAuthenticated } from "@/lib/auth";
import {
  companyAbbreviation,
  logoUrl,
  portalName,
  portalSubtitle,
  copyrightText,
  themeColors,
  demoCredentials,
} from "@/config/portal-config";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) router.replace("/portal/my-home/overview");
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const user = login(username, password);
      if (user) {
        router.push("/portal/my-home/overview");
      } else {
        setError("Invalid username or password.");
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003399] to-[#0044CC] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-3 shadow-lg overflow-hidden">
            {logoUrl ? (
              <img src={logoUrl} alt={companyAbbreviation} className="w-full h-full object-contain" />
            ) : (
              <span className="font-bold text-xl" style={{ color: themeColors.primary }}>{companyAbbreviation}</span>
            )}
          </div>
          <h1 className="text-white text-2xl font-bold">{portalName}</h1>
          <p className="text-blue-200 text-sm">{portalSubtitle}</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-2xl p-6">
          <h2 className="text-[#003399] font-bold text-lg mb-1">Sign In</h2>
          <p className="text-gray-500 text-xs mb-4">Please enter your credentials to continue</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. gowri.ganesh"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#003399] focus:ring-1 focus:ring-[#003399]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#003399] focus:ring-1 focus:ring-[#003399]"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#003399] hover:bg-[#0044CC] text-white font-medium py-2 rounded text-sm transition-colors disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200 text-xs text-gray-600">
            <strong>Demo credentials:</strong><br />
            Username: <code className="bg-white px-1 rounded">{demoCredentials.username}</code><br />
            Password: <code className="bg-white px-1 rounded">{demoCredentials.password}</code>
          </div>
        </div>

        <p className="text-center text-blue-200 text-xs mt-4">
          {copyrightText}
        </p>
      </div>
    </div>
  );
}
