"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface LearningRecord {
  id: string;
  date: string;
  progress: number;
}

interface LearningContextType {
  records: LearningRecord[];
  addRecord: (id: string, progress: number) => void;
  getRecord: (id: string) => LearningRecord | undefined;
}

const LearningContext = createContext<LearningContextType | undefined>(undefined);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [records, setRecords] = useState<LearningRecord[]>([]);

  // Load records from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("science-learning-records");
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse learning records", e);
      }
    }
  }, []);

  // Save records to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("science-learning-records", JSON.stringify(records));
  }, [records]);

  const addRecord = (id: string, progress: number) => {
    const today = new Date().toISOString().split('T')[0];
    setRecords((prev) => {
      const existing = prev.find((r) => r.id === id);
      if (existing) {
        // Update progress if it's higher than existing
        return prev.map((r) =>
          r.id === id ? { ...r, progress: Math.max(r.progress, progress), date: today } : r
        );
      }
      return [{ id, date: today, progress }, ...prev];
    });
  };

  const getRecord = (id: string) => records.find((r) => r.id === id);

  return (
    <LearningContext.Provider value={{ records, addRecord, getRecord }}>
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (context === undefined) {
    throw new Error("useLearning must be used within a LearningProvider");
  }
  return context;
}
