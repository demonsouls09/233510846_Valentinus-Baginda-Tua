import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  student: "@eduguide/student",
  courses: "@eduguide/courses",
  settings: "@eduguide/settings"
};

export async function loadStoredData(defaultData) {
  const entries = await AsyncStorage.multiGet([KEYS.student, KEYS.courses, KEYS.settings]);
  const parsed = Object.fromEntries(
    entries.map(([key, value]) => [key, value ? JSON.parse(value) : null])
  );

  return {
    student: parsed[KEYS.student] ?? defaultData.student,
    courses: parsed[KEYS.courses] ?? defaultData.courses,
    settings: parsed[KEYS.settings] ?? defaultData.settings
  };
}

export async function saveStudent(student) {
  await AsyncStorage.setItem(KEYS.student, JSON.stringify(student));
}

export async function saveCourses(courses) {
  await AsyncStorage.setItem(KEYS.courses, JSON.stringify(courses));
}

export async function saveSettings(settings) {
  await AsyncStorage.setItem(KEYS.settings, JSON.stringify(settings));
}

export async function resetStoredData() {
  await AsyncStorage.multiRemove([KEYS.student, KEYS.courses, KEYS.settings]);
}
