
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useWellness } from "../context/Wellness";

import {
  Footprints,
  Droplets,
  Moon,
  Activity,
  CalendarDays,
  Smile,
  HeartPulse,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Generate a date using the user's local timezone
function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Reusable wellness statistics card
function StatCard({ title, value, subtitle, icon: Icon, color, percent }) {
  const progress = Math.min(100, Math.max(0, percent || 0));

  return (
    <section className="panel wt-stat-card">
      <div
        className="wt-stat-icon"
        style={{ backgroundColor: `${color}20`, color }}
      >
        <Icon size={24} aria-hidden="true" />
      </div>

      <p className="wt-stat-label">{title}</p>
      <h2 className="wt-stat-value">{value}</h2>

      <progress
        className="wt-goal-progress"
        aria-label={`${title} goal progress`}
        max={100}
        value={progress}
        style={{ accentColor: color }}
      />

      <small>{subtitle}</small>
    </section>
  );
}

const metrics = {
  Steps: {
    label: "Daily steps",
    unit: "steps",
    color: "#20a58b",
  },
  "Water (mL)": {
    label: "Water intake",
    unit: "mL",
    color: "#38a8db",
  },
  "Sleep (hours)": {
    label: "Sleep duration",
    unit: "hrs",
    color: "#a78bfa",
  },
};

export default function Dashboard() {
  const { data: d } = useWellness();
  const [metric, setMetric] = useState("Steps");

  const today = localDate();

  const sum = (category) =>
    d.progress
      .filter(
        (record) =>
          record.category === category && record.date === today
      )
      .reduce((total, record) => total + Number(record.value || 0), 0);

  const steps = sum("Steps");
  const water = sum("Water (mL)");
  const sleep = sum("Sleep (hours)");

  // Personalised wellness goals from Settings
  const stepGoal = Number(d.settings.goal) || 8000;
  const waterGoal = Number(d.settings.waterGoal) || 2000;
  const sleepGoal = Number(d.settings.sleepGoal) || 8;

  const completed = d.activities.filter(
    (record) => record.done
  ).length;

  const totalActivities = d.activities.length;

  const completionRate = totalActivities
    ? Math.round((completed / totalActivities) * 100)
    : 0;

  const upcoming = d.appointments
    .filter(
      (record) =>
        new Date(`${record.date}T${record.time}`) >= new Date()
    )
    .sort((a, b) =>
      (a.date + a.time).localeCompare(b.date + b.time)
    );

  const latestMood = [...d.mood]
    .sort((a, b) => a.date.localeCompare(b.date))
    .at(-1);

  // Prepare actual wellness records for the last seven days
  const weeklyData = useMemo(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));

      const dateKey = localDate(date);

      const value = d.progress
        .filter(
          (record) =>
            record.category === metric &&
            record.date === dateKey
        )
        .reduce(
          (total, record) => total + Number(record.value || 0),
          0
        );

      return {
        day: date.toLocaleDateString("en-AU", {
          weekday: "short",
        }),
        date: dateKey,
        value,
      };
    });
  }, [d.progress, metric, today]);

  const hasWeeklyRecords = d.progress.some(
    (record) =>
      record.category === metric &&
      weeklyData.some((day) => day.date === record.date)
  );

  const weeklyTotal = weeklyData.reduce(
    (total, record) => total + record.value,
    0
  );

  return (
    <div className="wt-dashboard">

      {/* Welcome banner */}
      <header className="wt-welcome">
        <div>
          <span className="wt-welcome-date">
            {new Date().toLocaleDateString("en-AU", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>

          <h2>Welcome, {d.settings.name}!</h2>

          <p>
            Small steps today. A healthier tomorrow.
          </p>

          <Link to="/progress" className="wt-banner-link">
            Log your progress
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <HeartPulse
          className="wt-welcome-icon"
          size={100}
          aria-hidden="true"
        />
      </header>

      {/* Wellness statistics */}
      <div className="cards wt-stat-grid">
        <StatCard
          title="Steps today"
          value={steps.toLocaleString()}
          subtitle={`Goal: ${stepGoal.toLocaleString()} steps`}
          icon={Footprints}
          color="#20a58b"
          percent={(steps / stepGoal) * 100}
        />

        <StatCard
          title="Water intake"
          value={`${water.toLocaleString()} mL`}
          subtitle={`Daily target: ${waterGoal} mL`}
          icon={Droplets}
          color="#38a8db"
          percent={(water / waterGoal) * 100}
        />

        <StatCard
          title="Sleep duration"
          value={`${sleep} hrs`}
          subtitle={`Daily target: ${sleepGoal} hours`}
          icon={Moon}
          color="#a78bfa"
          percent={(sleep / sleepGoal) * 100}
        />

        <StatCard
          title="Activities completed"
          value={`${completed} / ${totalActivities}`}
          subtitle={`${completionRate}% completed`}
          icon={Activity}
          color="#e99a45"
          percent={completionRate}
        />
      </div>

      {/* Interactive weekly chart */}
      <section className="panel wt-chart-panel">
        <div className="wt-section-heading">
          <div>
            <h3>
              <TrendingUp size={21} aria-hidden="true" />
              Weekly wellness overview
            </h3>
            <p>Monitor your progress over the last seven days.</p>
          </div>

          <div className="wt-chart-filter">
            <label htmlFor="wellness-metric">Metric</label>

            <select
              id="wellness-metric"
              value={metric}
              onChange={(event) => setMetric(event.target.value)}
            >
              <option value="Steps">Steps</option>
              <option value="Water (mL)">Water intake</option>
              <option value="Sleep (hours)">Sleep duration</option>
            </select>
          </div>
        </div>

        <div className="wt-chart-summary">
          <span>Seven-day total</span>
          <strong>
            {weeklyTotal.toLocaleString()} {metrics[metric].unit}
          </strong>
        </div>

        {!hasWeeklyRecords && (
          <p className="wt-empty-message">
            No records for this period. Add progress records to
            see your wellness trends.
          </p>
        )}

        <div
          className="wt-chart-container"
          role="img"
          aria-label={`Seven-day ${metrics[metric].label} chart`}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyData}>
              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
                stroke="currentColor"
                opacity={0.12}
              />

              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "currentColor", fontSize: 12 }}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: "currentColor", fontSize: 12 }}
              />

              <Tooltip
                cursor={{ fill: "#20a58b15" }}
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderRadius: "12px",
                  border: "1px solid #dbe5e1",
                  color: "#173b36",
                }}
                formatter={(value) => [
                  `${value} ${metrics[metric].unit}`,
                  metrics[metric].label,
                ]}
              />

              <Bar
                dataKey="value"
                fill={metrics[metric].color}
                radius={[7, 7, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <details className="wt-chart-data">
          <summary>View chart data</summary>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>{metrics[metric].label}</th>
              </tr>
            </thead>
            <tbody>
              {weeklyData.map((record) => (
                <tr key={record.date}>
                  <td>{record.date}</td>
                  <td>
                    {record.value} {metrics[metric].unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </section>

      {/* Activities and appointments */}
      <div className="wt-dashboard-columns">

        <section className="panel wt-detail-panel">
          <h3>
            <Activity size={21} aria-hidden="true" />
            Activity completion
          </h3>

          <div
            className="wt-completion-ring"
            style={{ "--completion": `${completionRate}%` }}
          >
            <div>
              <strong>{completionRate}%</strong>
              <small>Completed</small>
            </div>
          </div>

          <p>
            {completed} of {totalActivities} activities completed.
          </p>

          <Link to="/activities" className="wt-text-link">
            Manage activities
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>

        <section className="panel wt-detail-panel">
          <h3>
            <CalendarDays size={21} aria-hidden="true" />
            Upcoming appointments
          </h3>

          {upcoming.length ? (
            upcoming.slice(0, 3).map((record) => (
              <div className="wt-appointment-item" key={record.id}>
                <div className="wt-appointment-icon">
                  <CalendarDays size={22} aria-hidden="true" />
                </div>

                <div>
                  <strong>{record.name}</strong>
                  <p>
                    {record.date} at {record.time}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="wt-empty-state">
              <CalendarDays size={40} aria-hidden="true" />
              <p>No upcoming appointments.</p>
              <small>Plan your next wellness appointment.</small>
            </div>
          )}

          <Link to="/appointments" className="wt-text-link">
            Manage appointments
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>

      {/* Mood summary */}
      <section className="panel wt-mood-panel">
        <div className="wt-mood-icon">
          <Smile size={36} aria-hidden="true" />
        </div>

        <div className="wt-mood-content">
          <h3>How are you feeling?</h3>

          <p>
            Latest mood:{" "}
            <strong>
              {latestMood?.category || "No mood recorded yet"}
            </strong>
          </p>

          <small>
            Take a moment to check in with yourself.
          </small>
        </div>

        <Link to="/mood" className="wt-text-link">
          Record your mood
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <footer className="wt-dashboard-footer">
        WellTrack supports personal wellbeing tracking and is
        not a substitute for professional medical advice.
      </footer>
    </div>
  );
}
