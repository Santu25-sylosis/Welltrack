
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

const Context = createContext(null);
const STORAGE_KEY = "welltrack-v1";

const defaultSettings = {
  name: "User",
  goal: 8000,
  waterGoal: 2000,
  sleepGoal: 8,
  dark: false,
};

function positiveNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0
    ? number
    : fallback;
}

// Preserve existing records and support new settings
function normaliseData(source) {
  const saved = source?.settings || {};

  return {
    activities: Array.isArray(source?.activities)
      ? source.activities
      : [],

    appointments: Array.isArray(source?.appointments)
      ? source.appointments
      : [],

    progress: Array.isArray(source?.progress)
      ? source.progress
      : [],

    mood: Array.isArray(source?.mood)
      ? source.mood
      : [],

    settings: {
      ...defaultSettings,
      ...saved,

      name:
        typeof saved.name === "string" && saved.name.trim()
          ? saved.name
          : defaultSettings.name,

      goal: positiveNumber(saved.goal, 8000),
      waterGoal: positiveNumber(saved.waterGoal, 2000),
      sleepGoal: Math.min(
        24,
        positiveNumber(saved.sleepGoal, 8)
      ),

      dark: saved.dark === true,
    },
  };
}

export const useWellness = () => useContext(Context);

export function WellnessProvider({ children }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [storageError, setStorageError] = useState("");
  const [attempt, setAttempt] = useState(0);

  // Load mock data asynchronously
  useEffect(() => {
    const controller = new AbortController();

    setError("");

    async function loadData() {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data.json`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Could not load wellness data.");
        }

        const seed = await response.json();

        let saved = null;

        try {
          saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
          );
        } catch {
          setStorageError(
            "Saved data could not be read. Default data has been loaded."
          );
        }

        if (!controller.signal.aborted) {
          setData(normaliseData(saved || seed));
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err.message || "Unable to load wellness data."
          );
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, [attempt]);

  // Save changes to browser storage
  useEffect(() => {
    if (!data) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );

      setStorageError("");
    } catch {
      setStorageError(
        "Browser storage is unavailable. Changes may not persist."
      );
    }
  }, [data]);

  // Update individual sections of shared state
  const update = useCallback((key, fn) => {
    setData((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        [key]: fn(previous[key]),
      };
    });
  }, []);

  // Clear records while retaining user preferences
  const resetRecords = useCallback(() => {
    setData((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        activities: [],
        appointments: [],
        progress: [],
        mood: [],
      };
    });
  }, []);

  // Restore default wellness goals
  const resetPreferences = useCallback(() => {
    setData((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        settings: { ...defaultSettings },
      };
    });
  }, []);

  const retry = useCallback(() => {
    setAttempt((previous) => previous + 1);
  }, []);

  const value = useMemo(
    () => ({
      data,
      update,
      error: error || storageError,
      storageError,
      retry,
      resetRecords,
      resetPreferences,
    }),
    [
      data,
      update,
      error,
      storageError,
      retry,
      resetRecords,
      resetPreferences,
    ]
  );

  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
}
