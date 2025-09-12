import React, { useEffect } from "react";
import { X, Edit, Check, LogOut } from "lucide-react";

import Button from "../ui/Button";
import Input from "../ui/Input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../ui/Card";

export default function ProfileView({ adminProfile, setAdminProfile, isEditingProfile, setIsEditingProfile, setView }) {

  // Fetch admin profile on component mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:5000/api/auth/profile", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setAdminProfile(data))
      .catch(err => console.error(err));
  }, [setAdminProfile]);

  // Save profile changes
  const handleSaveProfile = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:5000/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ username: adminProfile.username, email: adminProfile.email })
      });
      const updated = await res.json();
      setAdminProfile(updated);
      setIsEditingProfile(false);
    } catch (err) {
      console.error("Profile update failed:", err);
    }
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    setView("login"); // redirect to login page
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Admin Profile</h2>
        <Button variant="outline" onClick={() => setView("admin")}>
          <X className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <img src={adminProfile.avatar} alt={adminProfile.name} className="w-16 h-16 rounded-full object-cover" />
            <div>
              <CardTitle>{adminProfile.name}</CardTitle>
              <p className="text-gray-500">{adminProfile.email}</p>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {isEditingProfile ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <Input value={adminProfile.name} onChange={e => setAdminProfile({ ...adminProfile, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <Input type="email" value={adminProfile.email} onChange={e => setAdminProfile({ ...adminProfile, email: e.target.value })} />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSaveProfile}>
                  <Check className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setIsEditingProfile(false)}>Cancel</Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <p className="font-medium">{adminProfile.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <p className="font-medium">{adminProfile.email}</p>
              </div>
              <Button onClick={() => setIsEditingProfile(true)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
