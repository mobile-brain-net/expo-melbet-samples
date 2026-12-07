import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useSyncExternalStore } from "react";

import { setSampleCup as fillNextCup } from "./setSampleCup";
import { tipSampleCup as emptyLastCup } from "./tipSampleCup";
import { parseSampleCups, seedSampleCups, type SampleCup } from "./types";

const STORAGE_KEY = "sample.tray.cups";

let cups: SampleCup[] = seedSampleCups();
const listeners = new Set<() => void>();
let hydrateTask: Promise<void> | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return cups;
}

function loadSampleCups(): Promise<void> {
  if (!hydrateTask) {
    hydrateTask = (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = parseSampleCups(raw);
        if (!parsed) return;
        cups = parsed;
        emit();
      } catch {
        // Keep the seeded tray when the device store cannot be read.
      }
    })();
  }
  return hydrateTask;
}

async function commit(next: (current: SampleCup[]) => SampleCup[]) {
  await loadSampleCups();
  const updated = next(cups);
  if (updated === cups) return;
  cups = updated;
  emit();
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cups));
  } catch {
    // The tray still shows the change for this open.
  }
}

export function useSampleCup() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    void loadSampleCups();
  }, []);

  const setSampleCup = useCallback(() => {
    void commit(fillNextCup);
  }, []);

  const tipSampleCup = useCallback(() => {
    void commit(emptyLastCup);
  }, []);

  const filledCount = current.filter((cup) => cup.sample != null).length;

  return { cups: current, filledCount, setSampleCup, tipSampleCup };
}
