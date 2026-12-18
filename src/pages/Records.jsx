
import React, { useState, useMemo } from "react";
import { useWellness } from "../context/Wellness";

import {
  Activity,
  CalendarDays,
  TrendingUp,
  Smile,
  Plus,
  Search,
  Filter,
  Pencil,
  Trash2,
  CheckCircle2,
  Clock,
  ClipboardList,
  AlertCircle,
  X,
  Footprints,
  Droplets,
  Moon,
} from "lucide-react";

const config = {
  activities: {
    title: "Wellness activities",
    description: "Build healthy habits and celebrate your achievements.",
    label: "Activity name",
    placeholder: "e.g. Morning walk",
    categories: ["Exercise", "Mindfulness", "Nutrition", "Other"],
    unit: "Minutes",
    icon: Activity,
    button: "Add activity",
  },
  appointments: {
    title: "Appointments",
    description: "Organise your upcoming health and wellbeing appointments.",
    label: "Appointment name",
    placeholder: "e.g. General health check-up",
    categories: ["GP", "Dental", "Wellbeing", "Other"],
    icon: CalendarDays,
    button: "Add appointment",
  },
  progress: {
    title: "Progress tracking",
    description: "Track your daily wellness goals and personal achievements.",
    label: "Record name",
    placeholder: "e.g. Daily wellness check-in",
    categories: [
      "Steps",
      "Water (mL)",
      "Sleep (hours)",
      "Exercise (minutes)",
    ],
    unit: "Amount",
    icon: TrendingUp,
    button: "Log progress",
  },
  mood: {
    title: "Mood tracker",
    description: "Take a moment to reflect on how you are feeling.",
    label: "Personal note",
    placeholder: "How was your day?",
    categories: ["Happy", "Calm", "Neutral", "Stressed", "Sad"],
    icon: Smile,
    button: "Save mood",
  },
};

const moods = {
  Happy: "😄",
  Calm: "😌",
  Neutral: "😐",
  Stressed: "😣",
  Sad: "😢",
};

const progressUnits = {
  Steps: "steps",
  "Water (mL)": "mL",
  "Sleep (hours)": "hours",
  "Exercise (minutes)": "minutes",
};

const progressIcons = {
  Steps: Footprints,
  "Water (mL)": Droplets,
  "Sleep (hours)": Moon,
  "Exercise (minutes)": Activity,
};

function localDate(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-AU",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
}

function appointmentUpcoming(record) {
  return new Date(`${record.date}T${record.time}`) >= new Date();
}

// Reusable summary card
function SummaryCard({ label, value, icon: Icon }) {
  return (
    <section className="panel wt-record-summary">
      <div className="wt-record-summary-icon">
        <Icon size={23} aria-hidden="true" />
      </div>

      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
    </section>
  );
}

// Reset local form state when switching between pages
export default function Records({ kind }) {
  return <RecordsPage key={kind} kind={kind} />;
}

function RecordsPage({ kind }) {
  const { data, update } = useWellness();
  const c = config[kind];
  const PageIcon = c.icon;

  const blank = () => ({
    name: "",
    date: localDate(),
    category: c.categories[0],
    value: "",
    time: "09:00",
  });

  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const allRecords = data[kind];

  const change = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const resetForm = () => {
    setEditing(null);
    setForm(blank());
    setError("");
  };

  const save = (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (kind !== "mood" && !form.name.trim()) {
      setError("Please enter a record name.");
      return;
    }

    if (!form.date) {
      setError("Please select a date.");
      return;
    }

    if (!c.categories.includes(form.category)) {
      setError("Please select a valid category.");
      return;
    }

    if (kind !== "appointments" && form.date > localDate()) {
      setError("Please select today or a past date.");
      return;
    }

    const amount = Number(form.value);

    if (
      c.unit &&
      (!form.value.trim?.() && form.value === "" ||
        !Number.isFinite(amount) ||
        amount <= 0)
    ) {
      setError("Please enter a valid positive amount.");
      return;
    }

    if (
      kind === "progress" &&
      form.category === "Steps" &&
      !Number.isInteger(amount)
    ) {
      setError("Steps must be entered as a whole number.");
      return;
    }

    if (
      kind === "progress" &&
      form.category === "Sleep (hours)" &&
      amount > 24
    ) {
      setError("Sleep duration cannot exceed 24 hours per record.");
      return;
    }

    if (
      kind === "appointments" &&
      (!form.time ||
        new Date(`${form.date}T${form.time}`) <= new Date())
    ) {
      setError("Please choose a future appointment date and time.");
      return;
    }

    const record = {
      ...form,
      name: form.name.trim() || form.category,
      value: c.unit ? amount : 0,
      id: editing || crypto.randomUUID(),
    };

    update(kind, (records) =>
      editing
        ? records.map((item) =>
            item.id === editing
              ? { ...item, ...record }
              : item
          )
        : [...records, { ...record, done: false }]
    );

    setMessage(
      editing
        ? "Record updated successfully."
        : "Record added successfully."
    );

    resetForm();
  };

  const rows = useMemo(() => {
    return allRecords
      .filter(
        (record) =>
          (filter === "All" || record.category === filter) &&
          `${record.name} ${record.category}`
            .toLowerCase()
            .includes(search.trim().toLowerCase())
      )
      .sort((a, b) => {
        const first = `${a.date}${a.time || ""}`;
        const second = `${b.date}${b.time || ""}`;

        return sort === "newest"
          ? second.localeCompare(first)
          : first.localeCompare(second);
      });
  }, [allRecords, filter, search, sort]);

  const completed = allRecords.filter(
    (record) => record.done
  ).length;

  const upcoming = allRecords.filter(
    appointmentUpcoming
  ).length;

  const todayCount = allRecords.filter(
    (record) => record.date === localDate()
  ).length;

  const startEdit = (record) => {
    setEditing(record.id);
    setForm({ ...blank(), ...record });
    setError("");
    setMessage("");

    document
      .getElementById("wt-record-form")
      ?.scrollIntoView({ block: "start" });

    document.getElementById("record-name")?.focus();
  };

  const removeRecord = (record) => {
    const question =
      kind === "appointments"
        ? "Remove this appointment from your schedule?"
        : "Are you sure you want to delete this record?";

    if (!window.confirm(question)) return;

    update(kind, (records) =>
      records.filter((item) => item.id !== record.id)
    );

    if (editing === record.id) resetForm();

    setMessage("Record removed successfully.");
    setError("");
  };

  return (
    <div className="wt-records-page">

      {/* Page header */}
      <header className="wt-record-header">
        <div className="wt-record-header-icon">
          <PageIcon size={30} aria-hidden="true" />
        </div>

        <div>
          <h2>{c.title}</h2>
          <p>{c.description}</p>
        </div>
      </header>

      {/* Summary cards */}
      <div className="wt-record-summary-grid">
        <SummaryCard
          label="Total records"
          value={allRecords.length}
          icon={ClipboardList}
        />

        <SummaryCard
          label={
            kind === "activities"
              ? "Completed"
              : kind === "appointments"
              ? "Upcoming"
              : "Recorded today"
          }
          value={
            kind === "activities"
              ? completed
              : kind === "appointments"
              ? upcoming
              : todayCount
          }
          icon={CheckCircle2}
        />

        <SummaryCard
          label={
            kind === "activities"
              ? "Pending"
              : kind === "appointments"
              ? "Past appointments"
              : "Matching records"
          }
          value={
            kind === "activities"
              ? allRecords.length - completed
              : kind === "appointments"
              ? allRecords.length - upcoming
              : rows.length
          }
          icon={Clock}
        />
      </div>

      {/* Record form */}
      <section className="panel wt-record-panel" id="wt-record-form">
        <h3>
          {editing ? (
            <Pencil size={20} aria-hidden="true" />
          ) : (
            <Plus size={20} aria-hidden="true" />
          )}

          {editing ? "Edit record" : c.button}
        </h3>

        <p className="wt-record-description">
          {editing
            ? "Update your existing record below."
            : "Enter the details to create a new record."}
        </p>

        <form onSubmit={save}>

          {/* Interactive mood selection */}
          {kind === "mood" && (
            <fieldset className="wt-mood-fieldset">
              <legend>How are you feeling today?</legend>

              <div className="wt-mood-options">
                {c.categories.map((mood) => (
                  <button
                    key={mood}
                    type="button"
                    className={`wt-mood-option ${
                      form.category === mood ? "selected" : ""
                    }`}
                    aria-pressed={form.category === mood}
                    onClick={() =>
                      setForm((previous) => ({
                        ...previous,
                        category: mood,
                      }))
                    }
                  >
                    <span aria-hidden="true">{moods[mood]}</span>
                    <small>{mood}</small>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="fields wt-record-fields">
            <label>
              {c.label}

              {kind === "mood" ? (
                <textarea
                  id="record-name"
                  name="name"
                  rows={3}
                  maxLength={150}
                  value={form.name}
                  placeholder={c.placeholder}
                  onChange={change}
                />
              ) : (
                <input
                  id="record-name"
                  name="name"
                  required
                  maxLength={150}
                  value={form.name}
                  placeholder={c.placeholder}
                  onChange={change}
                />
              )}
            </label>

            <label>
              Date
              <input
                type="date"
                name="date"
                required
                min={
                  kind === "appointments"
                    ? localDate()
                    : undefined
                }
                max={
                  kind !== "appointments"
                    ? localDate()
                    : undefined
                }
                value={form.date}
                onChange={change}
              />
            </label>

            {kind !== "mood" && (
              <label>
                Category
                <select
                  name="category"
                  value={form.category}
                  onChange={change}
                >
                  {c.categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>
            )}

            {c.unit && (
              <label>
                {kind === "progress"
                  ? `Amount (${progressUnits[form.category]})`
                  : c.unit}

                <input
                  type="number"
                  name="value"
                  min={
                    kind === "progress" &&
                    form.category === "Steps"
                      ? "1"
                      : "0.1"
                  }
                  max={
                    kind === "progress" &&
                    form.category === "Sleep (hours)"
                      ? "24"
                      : undefined
                  }
                  step={
                    kind === "progress" &&
                    form.category === "Steps"
                      ? "1"
                      : "any"
                  }
                  required
                  value={form.value}
                  onChange={change}
                  placeholder="Enter amount"
                />
              </label>
            )}

            {kind === "appointments" && (
              <label>
                Appointment time
                <input
                  type="time"
                  name="time"
                  required
                  value={form.time}
                  onChange={change}
                />
              </label>
            )}
          </div>

          {error && (
            <div className="wt-form-error" role="alert">
              <AlertCircle size={19} aria-hidden="true" />
              {error}
            </div>
          )}

          <div className="wt-form-actions">
            <button type="submit" className="wt-primary-button">
              <CheckCircle2 size={18} aria-hidden="true" />
              {editing ? "Save changes" : c.button}
            </button>

            {editing && (
              <button
                type="button"
                className="secondary wt-action-button"
                onClick={resetForm}
              >
                <X size={18} aria-hidden="true" />
                Cancel edit
              </button>
            )}
          </div>
        </form>

        <div role="status" aria-live="polite">
          {message && (
            <div className="wt-form-success">
              <CheckCircle2 size={19} aria-hidden="true" />
              {message}
            </div>
          )}
        </div>
      </section>

      {/* Search and record history */}
      <section className="panel wt-record-panel">
        <div className="wt-record-list-heading">
          <h3>
            <ClipboardList size={20} aria-hidden="true" />
            Your records
          </h3>

          <span className="wt-record-count">
            {rows.length} records
          </span>
        </div>

        <div className="wt-record-filters">
          <label>
            <span>
              <Search size={15} aria-hidden="true" /> Search
            </span>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search records..."
            />
          </label>

          <label>
            <span>
              <Filter size={15} aria-hidden="true" /> Category
            </span>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              {["All", ...c.categories].map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>

          <label>
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
        </div>

        {!rows.length && (
          <div className="wt-record-empty">
            <ClipboardList size={48} aria-hidden="true" />
            <h3>No records found</h3>
            <p>
              {allRecords.length
                ? "Try changing your search or category filter."
                : "Add your first record to get started."}
            </p>

            {allRecords.length > 0 && (
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        <div className="wt-record-list">
          {rows.map((record) => {
            const RecordIcon =
              kind === "progress"
                ? progressIcons[record.category] || TrendingUp
                : PageIcon;

            return (
              <article
                className="wt-record-card"
                key={record.id}
              >
                <div className="wt-record-card-icon">
                  {kind === "mood" ? (
                    <span aria-hidden="true">
                      {moods[record.category] || "😐"}
                    </span>
                  ) : (
                    <RecordIcon size={24} aria-hidden="true" />
                  )}
                </div>

                <div className="wt-record-card-content">
                  <strong>{record.name}</strong>

                  <div className="wt-record-meta">
                    <span className="wt-category-tag">
                      {record.category}
                    </span>

                    <span>{formatDate(record.date)}</span>

                    {kind === "appointments" && (
                      <span>{record.time}</span>
                    )}

                    {c.unit && (
                      <span>
                        {record.value}{" "}
                        {kind === "progress"
                          ? progressUnits[record.category]
                          : "minutes"}
                      </span>
                    )}
                  </div>

                  {kind === "activities" && (
                    <label className="check wt-completed-check">
                      <input
                        type="checkbox"
                        checked={!!record.done}
                        onChange={() =>
                          update(kind, (items) =>
                            items.map((item) =>
                              item.id === record.id
                                ? { ...item, done: !item.done }
                                : item
                            )
                          )
                        }
                      />

                      {record.done ? "Completed" : "Mark completed"}
                    </label>
                  )}

                  {kind === "appointments" && (
                    <span
                      className={`wt-appointment-status ${
                        appointmentUpcoming(record)
                          ? "upcoming"
                          : "past"
                      }`}
                    >
                      {appointmentUpcoming(record)
                        ? "Upcoming"
                        : "Past appointment"}
                    </span>
                  )}
                </div>

                <div className="wt-record-actions">
                  <button
                    type="button"
                    className="secondary wt-action-button"
                    aria-label={`Edit ${record.name}`}
                    onClick={() => startEdit(record)}
                  >
                    <Pencil size={16} aria-hidden="true" />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="danger wt-action-button"
                    aria-label={`Remove ${record.name}`}
                    onClick={() => removeRecord(record)}
                  >
                    <Trash2 size={16} aria-hidden="true" />

                    {kind === "appointments"
                      ? "Remove"
                      : "Delete"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
