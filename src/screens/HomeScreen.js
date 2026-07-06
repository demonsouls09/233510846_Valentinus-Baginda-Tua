import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Card, Chip, Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useEduGuide } from "../context/EduGuideContext";
import { colors } from "../theme/theme";

const quickMenus = [
  { label: "Jadwal", icon: "calendar-month" },
  { label: "KRS", icon: "clipboard-text" },
  { label: "Nilai", icon: "chart-line" },
  { label: "Kampus", icon: "map-marker" }
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { student, courses, settings, error } = useEduGuide();
  const registeredCourse = route.params?.registeredCourse;

  const openCourses = () => {
    navigation.navigate("Courses");
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <View>
          <Text variant="labelLarge" style={styles.heroLabel}>
            Selamat datang
          </Text>
          <Text variant="headlineSmall" style={styles.heroTitle}>
            {student.name}
          </Text>
          <Text variant="bodyMedium" style={styles.heroText}>
            {student.npm} - {student.program}
          </Text>
        </View>
        <MaterialCommunityIcons name="school-outline" size={54} color={colors.onPrimary} />
      </View>

      {registeredCourse ? (
        <Card style={styles.successCard} mode="contained">
          <Card.Content>
            <Text variant="titleMedium" style={styles.successTitle}>
              Pendaftaran berhasil
            </Text>
            <Text variant="bodyMedium">{registeredCourse.title} berhasil ditambahkan ke rencana studi.</Text>
          </Card.Content>
        </Card>
      ) : null}

      {error ? (
        <Card style={styles.warningCard} mode="contained">
          <Card.Content>
            <Text variant="bodyMedium" style={styles.warningText}>
              {error}
            </Text>
          </Card.Content>
        </Card>
      ) : null}

      <Text variant="titleMedium" style={styles.sectionTitle}>
        Menu Cepat
      </Text>
      <View style={styles.quickGrid}>
        {quickMenus.map((item) => (
          <Card key={item.label} style={styles.quickCard} mode="elevated">
            <Card.Content style={styles.quickContent}>
              <MaterialCommunityIcons name={item.icon} size={28} color={colors.primary} />
              <Text variant="labelLarge" style={styles.quickText}>
                {item.label}
              </Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      <View style={styles.rowBetween}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          Rekomendasi Mata Kuliah
        </Text>
        <Chip compact icon="book-open-variant">
          {courses.length} MK
        </Chip>
      </View>

      {courses.slice(0, 2).map((course) => (
        <Card key={course.id} style={styles.courseCard} mode="outlined" onPress={() => navigation.navigate("CourseDetail", { courseId: course.id })}>
          <Card.Content>
            <Text variant="labelLarge" style={styles.courseCode}>
              {course.code}
            </Text>
            <Text variant="titleMedium">{course.name ?? course.title}</Text>
            <Text variant="bodySmall" style={styles.muted}>
              {course.schedule} - {course.room}
            </Text>
            {!settings.compactList ? (
              <Text variant="bodySmall" style={styles.muted} numberOfLines={1}>
                {course.note || course.description || "Belum ada catatan."}
              </Text>
            ) : null}
          </Card.Content>
        </Card>
      ))}

      <Button mode="contained" icon="arrow-right" onPress={openCourses} style={styles.button}>
        Lihat Semua Mata Kuliah
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 32 },
  hero: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 20,
    minHeight: 150,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  heroLabel: { color: "#DDEEE7" },
  heroTitle: { color: colors.onPrimary, fontWeight: "700", marginTop: 4 },
  heroText: { color: "#DDEEE7", marginTop: 6 },
  successCard: { backgroundColor: "#E4F7EC", marginTop: 16 },
  successTitle: { color: colors.primary, fontWeight: "700" },
  warningCard: { backgroundColor: "#FFF3D8", marginTop: 16 },
  warningText: { color: colors.warning },
  sectionTitle: { fontWeight: "700", marginTop: 20, marginBottom: 12 },
  quickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quickCard: { width: "48%", borderRadius: 8 },
  quickContent: { alignItems: "center", gap: 8 },
  quickText: { color: colors.text },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  courseCard: { marginBottom: 10, borderRadius: 8 },
  courseCode: { color: colors.primary, fontWeight: "700" },
  muted: { color: colors.muted, marginTop: 4 },
  button: { marginTop: 10, borderRadius: 8 }
});
