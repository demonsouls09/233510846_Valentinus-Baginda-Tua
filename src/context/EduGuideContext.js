import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { courses as seedCourses } from "../data/courses";
import { student as seedStudent } from "../data/student";
import { loadStoredData, resetStoredData, saveCourses, saveSettings, saveStudent } from "../storage/asyncStorageService";
import { initializeCache, writeCache } from "../storage/sqliteCache";

const EduGuideContext = createContext(null);

const defaultSettings = {
  darkMode: false,
  notifications: true,
  compactList: false
};

function normalizeCourse(course) {
  return {
    id: course.id ?? `mk-${Date.now()}`,
    code: course.code ?? "",
    title: course.title ?? course.name ?? "",
    name: course.name ?? course.title ?? "",
    credits: Number(course.credits ?? course.sks ?? 0),
    sks: Number(course.sks ?? course.credits ?? 0),
    lecturer: course.lecturer ?? course.dosen ?? "",
    dosen: course.dosen ?? course.lecturer ?? "",
    note: course.note ?? course.catatan ?? course.description ?? "",
    description: course.description ?? course.note ?? course.catatan ?? "",
    schedule: course.schedule ?? "Belum dijadwalkan",
    room: course.room ?? "Belum ditentukan",
    phone: course.phone ?? "+6281234567890",
    whatsapp: course.whatsapp ?? course.phone ?? "+6281234567890",
    email: course.email ?? "dosen@example.ac.id",
    location: course.location ?? "Universitas Contoh",
    createdAt: course.createdAt ?? new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

const defaultData = {
  student: seedStudent,
  courses: seedCourses.map(normalizeCourse),
  settings: defaultSettings
};

export function EduGuideProvider({ children }) {
  const [student, setStudentState] = useState(defaultData.student);
  const [courses, setCoursesState] = useState(defaultData.courses);
  const [settings, setSettingsState] = useState(defaultData.settings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const hydrate = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      await initializeCache();
      const stored = await loadStoredData(defaultData);
      setStudentState(stored.student);
      setCoursesState(stored.courses.map(normalizeCourse));
      setSettingsState({ ...defaultSettings, ...stored.settings });
      await writeCache("snapshot", stored);
    } catch (storageError) {
      setError("Data lokal gagal dimuat. Aplikasi memakai data bawaan sementara.");
      console.warn(storageError);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const persistCourses = useCallback(async (nextCourses) => {
    setSaving(true);
    setError("");
    try {
      setCoursesState(nextCourses);
      await saveCourses(nextCourses);
      await writeCache("courses", nextCourses);
    } catch (storageError) {
      setError("Perubahan mata kuliah gagal disimpan.");
      console.warn(storageError);
    } finally {
      setSaving(false);
    }
  }, []);

  const addCourse = useCallback(
    async (payload) => {
      const nextCourse = normalizeCourse({
        ...payload,
        id: `mk-${Date.now()}`,
        createdAt: new Date().toISOString()
      });
      await persistCourses([nextCourse, ...courses]);
      return nextCourse;
    },
    [courses, persistCourses]
  );

  const updateCourse = useCallback(
    async (id, payload) => {
      const nextCourses = courses.map((course) =>
        course.id === id ? normalizeCourse({ ...course, ...payload, id }) : course
      );
      await persistCourses(nextCourses);
    },
    [courses, persistCourses]
  );

  const deleteCourse = useCallback(
    async (id) => {
      await persistCourses(courses.filter((course) => course.id !== id));
    },
    [courses, persistCourses]
  );

  const updateStudent = useCallback(async (payload) => {
    setSaving(true);
    setError("");
    try {
      const nextStudent = { ...student, ...payload };
      setStudentState(nextStudent);
      await saveStudent(nextStudent);
      await writeCache("student", nextStudent);
    } catch (storageError) {
      setError("Data mahasiswa gagal disimpan.");
      console.warn(storageError);
    } finally {
      setSaving(false);
    }
  }, [student]);

  const updateSettings = useCallback(async (payload) => {
    setSaving(true);
    setError("");
    try {
      const nextSettings = { ...settings, ...payload };
      setSettingsState(nextSettings);
      await saveSettings(nextSettings);
      await writeCache("settings", nextSettings);
    } catch (storageError) {
      setError("Pengaturan gagal disimpan.");
      console.warn(storageError);
    } finally {
      setSaving(false);
    }
  }, [settings]);

  const resetData = useCallback(async () => {
    setSaving(true);
    setError("");
    try {
      await resetStoredData();
      setStudentState(defaultData.student);
      setCoursesState(defaultData.courses);
      setSettingsState(defaultData.settings);
      await writeCache("snapshot", defaultData);
    } catch (storageError) {
      setError("Reset data gagal dilakukan.");
      console.warn(storageError);
    } finally {
      setSaving(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      student,
      courses,
      settings,
      loading,
      saving,
      error,
      hydrate,
      addCourse,
      updateCourse,
      deleteCourse,
      updateStudent,
      updateSettings,
      resetData
    }),
    [student, courses, settings, loading, saving, error, hydrate, addCourse, updateCourse, deleteCourse, updateStudent, updateSettings, resetData]
  );

  return <EduGuideContext.Provider value={value}>{children}</EduGuideContext.Provider>;
}

export function useEduGuide() {
  const context = useContext(EduGuideContext);
  if (!context) {
    throw new Error("useEduGuide must be used inside EduGuideProvider");
  }
  return context;
}
