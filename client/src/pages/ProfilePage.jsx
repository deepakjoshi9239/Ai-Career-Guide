import React, { useContext } from "react";
import { AuthContext } from "../components/AuthProvider";

export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  if (!user) return null;
  return (
    <div className="max-w-lg mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">My Profile</h1>
      <div className="bg-white rounded-2xl shadow p-6 border border-blue-100 animate-fade-in-up">
        <div className="mb-2 text-gray-700"><span className="font-semibold">Name:</span> {user.name}</div>
        <div className="mb-2 text-gray-700"><span className="font-semibold">Email:</span> {user.email}</div>
        <div className="mb-2 text-gray-700"><span className="font-semibold">User ID:</span> {user.id || user._id}</div>
      </div>
    </div>
  );
}
