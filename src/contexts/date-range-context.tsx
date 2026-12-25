import {
  addDaysToIsoDate,
  DEFAULT_TIMEZONE,
  formatDateInTimeZone,
} from "@/utils/format";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type DatePreset = "today" | "7d" | "30d" | "90d" | "custom";

type DateRangeContextValue = {
  preset: DatePreset;
  fromDate: string;
  toDate: string;
  timezoneName: string;
  setPreset: (preset: DatePreset) => void;
  setCustomRange: (fromDate: string, toDate: string) => void;
};

const STORAGE_KEY = "prooflynk_admin_date_range";

const DateRangeContext = createContext<DateRangeContextValue | undefined>(
  undefined,
);

function todayIso() {
  return formatDateInTimeZone(new Date(), DEFAULT_TIMEZONE);
}

function rangeFromPreset(preset: DatePreset) {
  const toDate = todayIso();
  if (preset === "today") return { fromDate: toDate, toDate };
  if (preset === "7d") return { fromDate: addDaysToIsoDate(toDate, -6), toDate };
  if (preset === "90d")
    return { fromDate: addDaysToIsoDate(toDate, -89), toDate };
  return { fromDate: addDaysToIsoDate(toDate, -29), toDate };
}

function readStoredRange() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as {
      preset: DatePreset;
      fromDate: string;
      toDate: string;
    };
  } catch {
    return null;
  }
}

export function DateRangeProvider({ children }: { children: ReactNode }) {
  const stored = readStoredRange();
  const initialPreset = stored?.preset ?? "30d";
  const initialRange =
    stored && stored.fromDate && stored.toDate
      ? { fromDate: stored.fromDate, toDate: stored.toDate }
      : rangeFromPreset(initialPreset === "custom" ? "30d" : initialPreset);

  const [preset, setPresetState] = useState<DatePreset>(
    stored?.preset ?? "30d",
  );
  const [fromDate, setFromDate] = useState(initialRange.fromDate);
  const [toDate, setToDate] = useState(initialRange.toDate);

  const persist = (
    nextPreset: DatePreset,
    nextFrom: string,
    nextTo: string,
  ) => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        preset: nextPreset,
        fromDate: nextFrom,
        toDate: nextTo,
      }),
    );
  };

  const setPreset = useCallback(
    (nextPreset: DatePreset) => {
      if (nextPreset === "custom") {
        setPresetState("custom");
        persist("custom", fromDate, toDate);
        return;
      }
      const range = rangeFromPreset(nextPreset);
      setPresetState(nextPreset);
      setFromDate(range.fromDate);
      setToDate(range.toDate);
      persist(nextPreset, range.fromDate, range.toDate);
    },
    [fromDate, toDate],
  );

  const setCustomRange = useCallback((nextFrom: string, nextTo: string) => {
    setPresetState("custom");
    setFromDate(nextFrom);
    setToDate(nextTo);
    persist("custom", nextFrom, nextTo);
  }, []);

  const value = useMemo(
    () => ({
      preset,
      fromDate,
      toDate,
      timezoneName: DEFAULT_TIMEZONE,
      setPreset,
      setCustomRange,
    }),
    [preset, fromDate, toDate, setPreset, setCustomRange],
  );

  return (
    <DateRangeContext.Provider value={value}>
      {children}
    </DateRangeContext.Provider>
  );
}

export function useDateRange() {
  const context = useContext(DateRangeContext);
  if (!context) {
    throw new Error("useDateRange must be used within DateRangeProvider");
  }
  return context;
}
