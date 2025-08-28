import { useState } from "react";

export function AccountSettings() {
  const [profile, setProfile] = useState({
    name: "John Anderson",
    email: "admin@makemytrade.com",
    phone: "+91 9876543210",
    department: "Executive",
    role: "super-admin",
    joinDate: "2023-01-15",
    photo: ""
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: ""
  });

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleProfilePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfile({ ...profile, photo: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleProfileSave = () => {
    alert("Profile updated successfully!");
  };

  const handlePasswordUpdate = () => {
    if (passwords.newPass !== passwords.confirm) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password updated successfully!");
  };

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">Account Settings</h2>

      <div className="bg-white p-4 md:p-6 rounded-lg shadow space-y-8">
        {/* Profile Section */}
        <section>
          <h3 className="text-lg font-semibold mb-4 border-b pb-2">Profile Information</h3>
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-4 sm:space-y-0">
            <div className="w-24 h-24 rounded-full bg-gray-100 overflow-hidden">
              {profile.photo ? (
                <img src={profile.photo} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                  No Photo
                </div>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleProfilePhoto}
              className="text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Full Name"
              className="p-2 border rounded w-full"
            />
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder="Email"
              className="p-2 border rounded w-full"
            />
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleProfileChange}
              placeholder="Phone Number"
              className="p-2 border rounded w-full"
            />
            <input
              type="text"
              value={profile.department}
              readOnly
              className="p-2 border rounded w-full bg-gray-100"
            />
            <input
              type="text"
              value={profile.role}
              readOnly
              className="p-2 border rounded w-full bg-gray-100"
            />
            <input
              type="text"
              value={profile.joinDate}
              readOnly
              className="p-2 border rounded w-full bg-gray-100"
            />
          </div>
          <button
            onClick={handleProfileSave}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save Changes
          </button>
        </section>

        {/* Security Section */}
        <section>
          <h3 className="text-lg font-semibold mb-4 border-b pb-2">Security Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="password"
              name="current"
              value={passwords.current}
              onChange={handlePasswordChange}
              placeholder="Current Password"
              className="p-2 border rounded w-full"
            />
            <input
              type="password"
              name="newPass"
              value={passwords.newPass}
              onChange={handlePasswordChange}
              placeholder="New Password"
              className="p-2 border rounded w-full"
            />
            <input
              type="password"
              name="confirm"
              value={passwords.confirm}
              onChange={handlePasswordChange}
              placeholder="Confirm New Password"
              className="p-2 border rounded w-full"
            />
          </div>
          <button
            onClick={handlePasswordUpdate}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Update Password
          </button>
        </section>

        {/* Notifications */}
        <section>
          <h3 className="text-lg font-semibold mb-4 border-b pb-2">Notification Preferences</h3>
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input type="checkbox" defaultChecked /> <span>Email Notifications</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" /> <span>SMS Notifications</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" defaultChecked /> <span>System Alerts</span>
            </label>
          </div>
        </section>

        {/* Danger Zone */}
        <section>
          <h3 className="text-lg font-semibold text-red-600 mb-4 border-b pb-2">Danger Zone</h3>
          <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
            Deactivate Account
          </button>
        </section>
      </div>
    </div>
  );
}
