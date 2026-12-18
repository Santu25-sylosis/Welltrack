
import React, { useState } from "react";
import { useWellness } from "../context/Wellness";

import {
  Settings as SettingsIcon,
  UserRound,
  Target,
  Footprints,
  Droplets,
  Moon,
  Sun,
  Database,
  Download,
  Trash2,
  ShieldCheck,
  Save,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

// Reusable settings section
function SettingsSection({
  title,
  description,
  icon: Icon,
  children,
}) {
  return (
    <section className="panel wt-settings-panel">
      <div className="wt-settings-heading">
        <div className="wt-settings-icon">
          <Icon size={24} aria-hidden="true" />
        </div>

        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

export default function Settings() {
  const {
    data,
    update,
    resetRecords,
    resetPreferences,
    storageError,
  } = useWellness();

  const [form, setForm] = useState({
    ...data.settings,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const change = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    setMessage("");
    setError("");
  };

  const save = (event) => {
    event.preventDefault();

    const goal = Number(form.goal);
    const waterGoal = Number(form.waterGoal);
    const sleepGoal = Number(form.sleepGoal);

    if (!form.name.trim()) {
      setError("Please enter your display name.");
      return;
    }

    if (
      !Number.isInteger(goal) ||
      goal < 1 ||
      goal > 100000
    ) {
      setError("Enter a step goal between 1 and 100,000.");
      return;
    }

    if (
      !Number.isFinite(waterGoal) ||
      waterGoal < 1 ||
      waterGoal > 10000
    ) {
      setError("Enter a water goal between 1 and 10,000 mL.");
      return;
    }

    if (
      !Number.isFinite(sleepGoal) ||
      sleepGoal <= 0 ||
      sleepGoal > 24
    ) {
      setError("Enter a sleep goal between 0.5 and 24 hours.");
      return;
    }

    const preferences = {
      ...form,
      name: form.name.trim(),
      goal,
      waterGoal,
      sleepGoal,
    };

    update("settings", () => preferences);

    setForm(preferences);
    setError("");
    setMessage("Preferences saved successfully.");
  };

  const exportData = () => {
    try {
      const exported = {
        application: "WellTrack",
        exportedAt: new Date().toISOString(),
        ...data,
      };

      const blob = new Blob(
        [JSON.stringify(exported, null, 2)],
        { type: "application/json" }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "welltrack-backup.json";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      setError("");
      setMessage("Your wellness data has been exported.");
    } catch {
      setMessage("");
      setError("Unable to export your wellness data.");
    }
  };

  const clearRecords = () => {
    const confirmed = window.confirm(
      "Delete all activities, appointments, progress and mood records? This cannot be undone."
    );

    if (!confirmed) return;

    resetRecords();
    setError("");
    setMessage(
      "All wellness records have been cleared. Your preferences were retained."
    );
  };

  const restoreDefaults = () => {
    const confirmed = window.confirm(
      "Restore default profile and wellness preferences?"
    );

    if (!confirmed) return;

    resetPreferences();

    setForm({
      name: "User",
      goal: 8000,
      waterGoal: 2000,
      sleepGoal: 8,
      dark: false,
    });

    setError("");
    setMessage("Default preferences restored.");
  };

  const totalRecords =
    data.activities.length +
    data.appointments.length +
    data.progress.length +
    data.mood.length;

  return (
    <div className="wt-settings-page">

      {/* Page header */}
      <header className="wt-record-header">
        <div className="wt-record-header-icon">
          <SettingsIcon size={30} aria-hidden="true" />
        </div>

        <div>
          <h2>Settings</h2>
          <p>
            Personalise your WellTrack experience and
            manage your wellness data.
          </p>
        </div>
      </header>

      <form className="wt-settings-form" onSubmit={save}>

        {/* Personal profile */}
        <SettingsSection
          title="Personal profile"
          description="Manage how your profile appears in WellTrack."
          icon={UserRound}
        >
          <div className="wt-profile-preview">
            <div className="wt-profile-avatar">
              {form.name.trim().charAt(0).toUpperCase() || "U"}
            </div>

            <div>
              <strong>{form.name || "Your name"}</strong>
              <p>WellTrack member</p>
            </div>
          </div>

          <div className="fields wt-record-fields">
            <label>
              Display name
              <input
                required
                maxLength={60}
                value={form.name}
                onChange={(event) =>
                  change("name", event.target.value)
                }
                placeholder="Enter your name"
              />
            </label>
          </div>
        </SettingsSection>

        {/* Wellness goals */}
        <SettingsSection
          title="Daily wellness goals"
          description="Set personal targets for your daily routine."
          icon={Target}
        >
          <div className="wt-settings-goals">

            <label className="wt-goal-field">
              <Footprints
                size={24}
                color="#20a58b"
                aria-hidden="true"
              />

              <strong>Daily steps</strong>
              <small>Your movement target</small>

              <input
                type="number"
                min="1"
                max="100000"
                step="1"
                required
                value={form.goal}
                onChange={(event) =>
                  change("goal", event.target.value)
                }
              />

              <small>Steps per day</small>
            </label>

            <label className="wt-goal-field">
              <Droplets
                size={24}
                color="#38a8db"
                aria-hidden="true"
              />

              <strong>Water intake</strong>
              <small>Your hydration target</small>

              <input
                type="number"
                min="1"
                max="10000"
                step="1"
                required
                value={form.waterGoal}
                onChange={(event) =>
                  change("waterGoal", event.target.value)
                }
              />

              <small>Millilitres per day</small>
            </label>

            <label className="wt-goal-field">
              <Moon
                size={24}
                color="#a78bfa"
                aria-hidden="true"
              />

              <strong>Sleep duration</strong>
              <small>Your rest target</small>

              <input
                type="number"
                min="0.5"
                max="24"
                step="0.5"
                required
                value={form.sleepGoal}
                onChange={(event) =>
                  change("sleepGoal", event.target.value)
                }
              />

              <small>Hours per day</small>
            </label>
          </div>

          <p className="wt-settings-note">
            These are personal tracking preferences, not
            medically recommended targets.
          </p>
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection
          title="Appearance"
          description="Choose your preferred visual theme."
          icon={Sun}
        >
          <div className="wt-theme-options">

            <button
              type="button"
              className={`wt-theme-option ${
                !form.dark ? "selected" : ""
              }`}
              aria-pressed={!form.dark}
              onClick={() => change("dark", false)}
            >
              <div className="wt-theme-preview light-preview">
                <div />
                <div>
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <span>
                <Sun size={18} aria-hidden="true" />
                Light mode
              </span>

              {!form.dark && (
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                />
              )}
            </button>

            <button
              type="button"
              className={`wt-theme-option ${
                form.dark ? "selected" : ""
              }`}
              aria-pressed={form.dark}
              onClick={() => change("dark", true)}
            >
              <div className="wt-theme-preview dark-preview">
                <div />
                <div>
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <span>
                <Moon size={18} aria-hidden="true" />
                Dark mode
              </span>

              {form.dark && (
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </SettingsSection>

        <div className="wt-settings-save">
          <button
            type="submit"
            className="wt-primary-button"
          >
            <Save size={18} aria-hidden="true" />
            Save preferences
          </button>

          <small>
            Changes apply after saving.
          </small>
        </div>
      </form>

      {/* Data management */}
      <SettingsSection
        title="Data management"
        description="Manage the wellness records stored in your browser."
        icon={Database}
      >
        <div className="wt-storage-summary">
          <div>
            <strong>{totalRecords}</strong>
            <p>Total wellness records</p>
          </div>

          <Database size={36} aria-hidden="true" />
        </div>

        <div className="wt-data-row">
          <div>
            <strong>Export wellness data</strong>
            <p>
              Download a JSON copy of your personal records
              and saved preferences.
            </p>
          </div>

          <button
            type="button"
            className="secondary wt-action-button"
            onClick={exportData}
          >
            <Download size={18} aria-hidden="true" />
            Export data
          </button>
        </div>

        <div className="wt-data-row">
          <div>
            <strong>Restore default preferences</strong>
            <p>
              Reset your display name, goals and appearance.
            </p>
          </div>

          <button
            type="button"
            className="secondary wt-action-button"
            onClick={restoreDefaults}
          >
            <RotateCcw size={18} aria-hidden="true" />
            Restore defaults
          </button>
        </div>

        <div className="wt-data-row">
          <div>
            <strong>Clear wellness records</strong>
            <p>
              Permanently remove your records while keeping
              your saved preferences.
            </p>
          </div>

          <button
            type="button"
            className="danger wt-action-button"
            onClick={clearRecords}
          >
            <Trash2 size={18} aria-hidden="true" />
            Clear records
          </button>
        </div>
      </SettingsSection>

      {/* Feedback */}
      <div role="status" aria-live="polite">
        {message && (
          <div className="wt-form-success">
            <CheckCircle2 size={20} aria-hidden="true" />
            {message}
          </div>
        )}
      </div>

      {(error || storageError) && (
        <div className="wt-form-error" role="alert">
          <AlertCircle size={20} aria-hidden="true" />
          {error || storageError}
        </div>
      )}

      {/* Privacy information */}
      <SettingsSection
        title="Privacy and wellbeing"
        description="Understand how your information is handled."
        icon={ShieldCheck}
      >
        <div className="wt-privacy-info">
          <ShieldCheck size={30} aria-hidden="true" />

          <div>
            <strong>Browser-based storage</strong>

            <p>
              WellTrack stores your personal records in this
              browser using localStorage. Your records are
              not automatically synchronised across devices.
            </p>

            <p>
              Browser storage is not encrypted by WellTrack.
              Avoid entering confidential medical information.
              Keep exported files private.
            </p>

            <p>
              WellTrack is an educational wellness tracking
              application and is not a substitute for
              professional medical advice.
            </p>
          </div>
        </div>
      </SettingsSection>

      <footer className="wt-dashboard-footer">
        WellTrack v1.0 · Health &amp; Wellbeing
      </footer>
    </div>
  );
}
