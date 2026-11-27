import { useEffect, useState } from "react";
import { useAuth } from "../../context/useAuth.js";
import { 
  updateProfile, 
  changePassword,
  updatePreferences
} from "../../services/user.js";

const defaultPreferences = {
    currency: "NGN",
    market: "NGX"
};

const defaultNotifications = {
    transactionAlerts: true,
    dividendReminders: true,
    securityAlerts: true
};

const readStorage = (key, fallback) => {
    try {
        const saved = localStorage.getItem(key);
        return saved ? { ...fallback, ...JSON.parse(saved) } : fallback;
    } catch {
        return fallback;
    }
};

const Settings = () => {
  const { user,  updateUser, logoutAllUserSessions } = useAuth();

  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  const [profileForm, setProfileForm] = useState({
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      userName: user?.userName || ""
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = readStorage("investmentNotifications", defaultNotifications);

    return {
      transactionAlerts: saved.transactionAlerts,
      dividendReminders: saved.dividendReminders,
      securityAlerts: saved.securityAlerts
    };
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

  const [preferences, setPreferences] = useState({
    currency: user?.currency || defaultPreferences.currency,
    market: user?.market || defaultPreferences.market
  });
  const [preferencesLoading, setPreferencesLoading] = useState(false);
  const [preferencesError, setPreferencesError] = useState("");
  const [preferencesSuccess, setPreferencesSuccess] = useState("");

  useEffect(() => {
    localStorage.setItem(
        "investmentNotifications",
        JSON.stringify(notifications)
    );
  }, [notifications]);

  const fullName = [user?.firstName, user?.lastName]
  .filter(Boolean)
  .join(" ") || "Account User";

  const username = user?.userName || "Not available";

  const initials = fullName
  .split(" ")
  .map((name) => name[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

  const tabs = [
    { id: "profile", label: "My Profile", icon: "◉" },
    { id: "security", label: "Security", icon: "⌑" },
    { id: "preferences", label: "Preferences", icon: "⚙" },
    { id: "notifications", label: "Notifications", icon: "♧" }
  ];

  const handleNotificationChange = (event) => {
    const { name, checked } = event.target;

    setNotifications((previous) => ({
        ...previous,
        [name]: checked
    }));
  };

  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfileForm((previous) => ({
        ...previous,
        [name]: value
    }));
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();

    try {
      setProfileLoading(true);
      setProfileError("");
      setProfileSuccess("");

      const response = await updateProfile(profileForm);

      updateUser(response.user);

      setIsEditing(false);
      setProfileSuccess(response.message);

    } catch (err) {
      setProfileError(
          err.response?.data?.message ||
          err.message ||
          "Unable to update your profile."
      );
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswordForm((previous) => ({
        ...previous,
        [name]: value
    }));
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        setPasswordError("New password and confirmation do not match.");
        return;
    }

    try {
      setPasswordLoading(true);

      const response = await changePassword({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
      });

      setPasswordSuccess(response.message);

      setPasswordForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
      });

    } catch (err) {
      setPasswordError(
          err.response?.data?.message ||
          err.message ||
          "Unable to change password."
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  const handlePreferenceChange = (event) => {
    const { name, value } = event.target;

    setPreferences((previous) => ({
        ...previous,
        [name]: value
    }));

    setPreferencesSuccess("");
   setPreferencesError("");
  };

  const handlePreferencesSubmit = async (event) => {
    event.preventDefault();

    try {
      setPreferencesLoading(true);
      setPreferencesError("");
      setPreferencesSuccess("");

      const response = await updatePreferences(preferences);

      setPreferences(response.preferences);

      updateUser(response.preferences);

      setPreferencesSuccess(response.message);

    } catch (err) {
        setPreferencesError(
            err.response?.data?.message ||
            err.message ||
            "Unable to update your preferences."
        );
    } finally {
        setPreferencesLoading(false);
    }
  };

  const handleLogoutAll = async () => {
    const confirmed = window.confirm(
        "Are you sure you want to log out all sessions?"
    );

    if (!confirmed) return;

    try {
        setLoading(true);
        setError("");

        await logoutAllUserSessions();
    } catch (err) {
        setError(
            err.response?.data?.message ||
            err.message ||
            "Unable to log out of all sessions."
        );
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Page heading */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-blue-950">
            Settings
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your personal information, account security
            and investment preferences.
          </p>
        </div>

        {/* Profile overview */}
        <section className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-xl font-bold text-blue-700">
                {initials}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-800">
                {fullName}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                  {user?.email || "Email unavailable"}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  @{username}
                </span>

                <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                  user?.emailVerified
                    ? "bg-green-50 text-green-700"
                    : "bg-amber-50 text-amber-700"
                }`}>
                  {user?.emailVerified
                    ? "Email verified"
                    : "Email not verified"}
                </span>
              </div>
            </div>
          </div>

          <div className="text-sm text-slate-500">
              Account settings
          </div>
        </section>

        {/* Horizontal navigation */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
          <nav className="flex min-w-max gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setError("");
                  }}
                  className={`flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition ${
                      activeTab === tab.id
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
          </nav>
        </div>

        {/* Main settings content */}
        <main className="min-h-[400px]">

          {/* PROFILE */}
          {activeTab === "profile" && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-800">
                      Personal Information
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Manage your registered account details.
                    </p>
                  </div>

                  {!isEditing && (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileForm({
                          firstName: user?.firstName || "",
                          lastName: user?.lastName || "",
                          userName: user?.userName || ""
                        });
                        setProfileError("");
                        setProfileSuccess("");
                        setIsEditing(true);
                      }}
                      className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Edit Profile
                    </button>
                  )}
              </div>

              {profileError && (
                <p className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                  {profileError}
                </p>
              )}

              {profileSuccess && (
                <p className="mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
                  {profileSuccess}
                </p>
              )}

              {isEditing ? (
                <form onSubmit={handleProfileSubmit}>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <ProfileInput
                      label="First Name"
                      name="firstName"
                      value={profileForm.firstName}
                      onChange={handleProfileChange}
                    />

                    <ProfileInput
                      label="Last Name"
                      name="lastName"
                      value={profileForm.lastName}
                      onChange={handleProfileChange}
                    />

                    <ProfileInput
                      label="Username"
                      name="userName"
                      value={profileForm.userName}
                      onChange={handleProfileChange}
                    />

                    <ProfileField
                      label="Email Address"
                      value={user?.email}
                    />
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={profileLoading}
                      className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                    >
                      {profileLoading ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      type="button"
                      disabled={profileLoading}
                      onClick={() => {
                          setIsEditing(false);
                          setProfileError("");
                          setProfileForm({
                              firstName: user?.firstName || "",
                              lastName: user?.lastName || "",
                              userName: user?.userName || ""
                          });
                      }}
                      className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <ProfileField
                    label="First Name"
                    value={user?.firstName}
                  />

                  <ProfileField
                    label="Last Name"
                    value={user?.lastName}
                  />

                  <ProfileField
                    label="Username"
                    value={username}
                  />

                  <ProfileField
                    label="Email Address"
                    value={user?.email}
                  />

                  <ProfileField
                    label="Full Name"
                    value={fullName}
                  />

                  <ProfileField
                    label="Email Verification"
                    value={
                      user?.emailVerified
                      ? "Verified"
                      : "Not verified"
                    }
                  />
                </div>
              )}
            </section>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-semibold text-slate-800">
                Security Settings
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                  Protect your account and manage access.
              </p>

              <div className="mt-8 divide-y divide-slate-100">
                  
                <div className="py-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-800">
                          Change Password
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          Change your password to protect your account.
                        </p>
                      </div>

                        <button
                          type="button"
                          onClick={() => setShowPasswords((previous) => !previous)}
                          className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                          {showPasswords ? "Hide passwords" : "Show passwords"}
                        </button>
                    </div>

                    {passwordError && (
                      <p className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                        {passwordError}
                      </p>
                    )}

                    {passwordSuccess && (
                      <p className="mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
                        {passwordSuccess}
                      </p>
                    )}

                    <form onSubmit={handlePasswordSubmit} className="mt-6 max-w-xl space-y-5">
                      <div>
                        <label
                          htmlFor="currentPassword"
                          className="mb-2 block text-sm font-medium text-slate-600"
                        >
                          Current Password
                        </label>

                        <input
                          type={showPasswords ? "text" : "password"}
                          id="currentPassword"
                          name="currentPassword"
                          value={passwordForm.currentPassword}
                          onChange={handlePasswordChange}
                          required
                          autoComplete="current-password"
                          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="newPassword"
                          className="mb-2 block text-sm font-medium text-slate-600"
                        >
                          New Password
                        </label>

                        <input
                          type={showPasswords ? "text" : "password"}
                          id="newPassword"
                          name="newPassword"
                          value={passwordForm.newPassword}
                          onChange={handlePasswordChange}
                          required
                          autoComplete="new-password"
                          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="confirmPassword"
                          className="mb-2 block text-sm font-medium text-slate-600"
                        >
                          Confirm New Password
                        </label>

                        <input
                          type={showPasswords ? "text" : "password"}
                          id="confirmPassword"
                          name="confirmPassword"
                          value={passwordForm.confirmPassword}
                          onChange={handlePasswordChange}
                          required
                          autoComplete="new-password"
                          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={passwordLoading}
                        className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {passwordLoading ? "Changing Password..." : "Change Password"}
                      </button>
                    </form>
                </div>
                <div className="py-6">
                  <h3 className="font-semibold text-slate-800">
                    Active Sessions
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Sign out from every device where
                    your account is currently active.
                  </p>

                  {error && (
                    <p className="mt-4 text-sm text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleLogoutAll}
                    disabled={loading}
                    className="mt-5 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                  >
                    {loading
                      ? "Logging out..."
                      : "Log out of all sessions"}
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* PREFERENCES */}
          {activeTab === "preferences" && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

                  <div>
                      <h2 className="text-xl font-semibold text-slate-800">
                          Investment Preferences
                      </h2>

                      <p className="mt-2 text-sm text-slate-500">
                          Customize how your portfolio information is displayed.
                      </p>
                  </div>

                  {preferencesError && (
                      <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                          {preferencesError}
                      </p>
                  )}

                  {preferencesSuccess && (
                      <p className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
                          {preferencesSuccess}
                      </p>
                  )}

                  <form onSubmit={handlePreferencesSubmit}>
                      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">

                          <PreferenceSelect
                              label="Default Currency"
                              name="currency"
                              value={preferences.currency}
                              onChange={handlePreferenceChange}
                              options={[
                                  { value: "NGN", label: "Nigerian Naira (NGN)" },
                                  { value: "USD", label: "US Dollar (USD)" }
                              ]}
                          />

                          <PreferenceSelect
                              label="Preferred Market"
                              name="market"
                              value={preferences.market}
                              onChange={handlePreferenceChange}
                              options={[
                                  { value: "NGX", label: "Nigerian Exchange (NGX)" },
                                  { value: "US", label: "United States Market" }
                              ]}
                          />
                      </div>

                      <div className="mt-8">
                          <button
                              type="submit"
                              disabled={preferencesLoading}
                              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                          >
                              {preferencesLoading
                                  ? "Saving..."
                                  : "Save Preferences"}
                          </button>
                      </div>
                  </form>

                  <p className="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
                      Your investment preferences are saved to your account
                      and will be available when you sign in on another device.
                  </p>
              </section>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                  <h2 className="text-xl font-semibold text-slate-800">
                      Notification Settings
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                      Choose which investment and account alerts
                      you would like to receive.
                  </p>

                  <div className="mt-8 divide-y divide-slate-100">
                    <NotificationOption
                      name="transactionAlerts"
                      label="Transaction notifications"
                      description="Alerts when a buy or sell transaction is recorded."
                      checked={notifications.transactionAlerts}
                      onChange={handleNotificationChange}
                    />

                    <NotificationOption
                      name="dividendReminders"
                      label="Dividend reminders"
                      description="Reminders about upcoming dividend events."
                      checked={notifications.dividendReminders}
                      onChange={handleNotificationChange}
                    />

                    <NotificationOption
                      name="securityAlerts"
                      label="Security alerts"
                      description="Important notifications about your account security."
                      checked={notifications.securityAlerts}
                      onChange={handleNotificationChange}
                    />
                  </div>
                  .

                  <p className="mt-6 text-xs text-slate-400">
                    These controls save your preferences only.
                    Actual notification delivery will require
                    a notification system.
                  </p>
              </section>
          )}
        </main>
      </div>
    </div>
  );
};


// Reusable profile field
const ProfileField = ({ label, value }) => (
  <div>
      <label className="mb-2 block text-sm font-medium text-slate-600">
          {label}
      </label>

      <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
          {value || "Not available"}
      </div>
  </div>
);


// Reusable preference selector
const PreferenceSelect = ({ label, name, value, onChange, options }) => (
  <div>
      <label
          htmlFor={name}
          className="mb-2 block text-sm font-medium text-slate-700"
      >
          {label}
      </label>

      <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
          {options.map((option) => (
              <option key={option.value} value={option.value}>
                  {option.label}
              </option>
          ))}
      </select>
  </div>
);
export default Settings;

// Reusable editable profile input
const ProfileInput = ({ label, name, value, onChange }) => (
    <div>
        <label
            htmlFor={name}
            className="mb-2 block text-sm font-medium text-slate-600"
        >
            {label}
        </label>

        <input
            type="text"
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
    </div>
);

// Reusable notification option
const NotificationOption = ({
  name,
  label,
  description,
  checked,
  onChange
}) => (
  <div className="flex items-center justify-between gap-5 py-6">
      <div>
          <h3 className="text-sm font-semibold text-slate-800">
              {label}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
              {description}
          </p>
      </div>

      <label className="relative inline-flex shrink-0 cursor-pointer items-center">
          <input
              type="checkbox"
              name={name}
              checked={checked}
              onChange={onChange}
              className="peer sr-only"
          />

          <div className="h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-blue-600 peer-focus:ring-4 peer-focus:ring-blue-100 after:absolute after:left-[3px] after:top-[3px] after:h-[18px] after:w-[18px] after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
      </label>
  </div>
);