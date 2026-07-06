import React from "react";
import { Alert, Linking, ScrollView, Share, StyleSheet, View } from "react-native";
import { Button, Card, Divider, Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { CommonActions } from "@react-navigation/native";
import CourseFormModal from "../components/CourseFormModal";
import { useEduGuide } from "../context/EduGuideContext";
import { colors } from "../theme/theme";

const openUrl = async (url, fallbackMessage) => {
  const supported = await Linking.canOpenURL(url);
  if (supported) {
    await Linking.openURL(url);
    return;
  }
  Alert.alert("Aplikasi tidak tersedia", fallbackMessage);
};

export default function CourseDetailScreen({ route, navigation }) {
  const { courses, student, saving, updateCourse, deleteCourse } = useEduGuide();
  const [editVisible, setEditVisible] = React.useState(false);
  const courseId = route.params?.courseId ?? route.params?.course?.id;
  const course = courses.find((item) => item.id === courseId) ?? route.params?.course;

  if (!course) {
    return (
      <View style={styles.missing}>
        <Text variant="titleMedium">Mata kuliah tidak ditemukan.</Text>
        <Button mode="contained" onPress={() => navigation.goBack()} style={styles.fullButton}>
          Kembali
        </Button>
      </View>
    );
  }

  const courseName = course.name ?? course.title;
  const courseCredits = course.sks ?? course.credits;
  const courseNote = course.note || course.description || "Belum ada catatan tambahan.";

  const callLecturer = () => openUrl(`tel:${course.phone}`, "Aplikasi telepon tidak ditemukan.");

  const chatLecturer = () => {
    const cleanNumber = course.whatsapp.replace(/[^\d]/g, "");
    return openUrl(`https://wa.me/${cleanNumber}`, "WhatsApp tidak ditemukan.");
  };

  const openMaps = () => {
    const query = encodeURIComponent(course.location);
    return openUrl(`https://www.google.com/maps/search/?api=1&query=${query}`, "Google Maps tidak ditemukan.");
  };

  const sendEmail = () => {
    const subject = encodeURIComponent(`Pertanyaan Mata Kuliah ${course.code}`);
    const body = encodeURIComponent(
      `Halo ${course.lecturer},\n\nSaya ${student.name} (${student.npm}) ingin bertanya tentang ${courseName}.\n\nTerima kasih.`
    );
    return openUrl(`mailto:${course.email}?subject=${subject}&body=${body}`, "Aplikasi email tidak ditemukan.");
  };

  const shareCourse = async () => {
    await Share.share({
      title: courseName,
      message: `${course.code} - ${courseName}\nDosen: ${course.lecturer}\nSKS: ${courseCredits}\nJadwal: ${course.schedule}\nCatatan: ${courseNote}`
    });
  };

  const registerCourse = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: "Main",
            params: {
              screen: "MainTabs",
              params: {
                screen: "Home",
                params: { registeredCourse: { ...course, title: courseName }, student }
              }
            }
          }
        ]
      })
    );
  };

  const submitEdit = async (payload) => {
    await updateCourse(course.id, payload);
    setEditVisible(false);
  };

  const confirmDelete = () => {
    Alert.alert("Hapus mata kuliah?", `${course.code} - ${courseName} akan dihapus dari penyimpanan lokal.`, [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          await deleteCourse(course.id);
          navigation.goBack();
        }
      }
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Card style={styles.headerCard} mode="contained">
        <Card.Content>
          <Text variant="labelLarge" style={styles.code}>
            {course.code}
          </Text>
          <Text variant="headlineSmall" style={styles.title}>
            {courseName}
          </Text>
          <Text variant="bodyMedium" style={styles.description}>
            {courseNote}
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.infoCard} mode="outlined">
        <Card.Content>
          <InfoRow icon="account-tie" label="Dosen" value={course.lecturer} />
          <InfoRow icon="calendar-clock" label="Jadwal" value={course.schedule} />
          <InfoRow icon="door" label="Ruang" value={course.room} />
          <InfoRow icon="book-education" label="Bobot" value={`${courseCredits} SKS`} />
        </Card.Content>
      </Card>

      <Text variant="titleMedium" style={styles.sectionTitle}>
        Intent Implisit
      </Text>
      <View style={styles.buttonGrid}>
        <Button mode="outlined" icon="phone" onPress={callLecturer} style={styles.intentButton}>
          Telepon
        </Button>
        <Button mode="outlined" icon="whatsapp" onPress={chatLecturer} style={styles.intentButton}>
          WhatsApp
        </Button>
        <Button mode="outlined" icon="map-marker" onPress={openMaps} style={styles.intentButton}>
          Maps
        </Button>
        <Button mode="outlined" icon="email" onPress={sendEmail} style={styles.intentButton}>
          Email
        </Button>
      </View>

      <Button mode="contained-tonal" icon="share-variant" onPress={shareCourse} style={styles.fullButton}>
        Bagikan Mata Kuliah
      </Button>
      <View style={styles.buttonGrid}>
        <Button mode="outlined" icon="pencil" onPress={() => setEditVisible(true)} style={styles.intentButton}>
          Edit
        </Button>
        <Button mode="outlined" icon="delete" onPress={confirmDelete} style={styles.intentButton} textColor="#BA1A1A">
          Hapus
        </Button>
      </View>
      <Button mode="contained" icon="check-circle" onPress={registerCourse} style={styles.fullButton}>
        Daftar
      </Button>
      <CourseFormModal
        visible={editVisible}
        course={course}
        saving={saving}
        onClose={() => setEditVisible(false)}
        onSubmit={submitEdit}
      />
    </ScrollView>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <View>
      <View style={styles.infoRow}>
        <MaterialCommunityIcons name={icon} size={22} color={colors.primary} />
        <View style={styles.infoText}>
          <Text variant="labelMedium" style={styles.infoLabel}>
            {label}
          </Text>
          <Text variant="bodyMedium">{value}</Text>
        </View>
      </View>
      <Divider style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 34 },
  headerCard: { backgroundColor: colors.primary, borderRadius: 8 },
  code: { color: "#DDEEE7", fontWeight: "700" },
  title: { color: colors.onPrimary, fontWeight: "700", marginTop: 8 },
  description: { color: "#ECF6F1", marginTop: 12, lineHeight: 21 },
  infoCard: { marginTop: 14, borderRadius: 8 },
  infoRow: { flexDirection: "row", gap: 12, alignItems: "center", paddingVertical: 10 },
  infoText: { flex: 1 },
  infoLabel: { color: colors.muted },
  divider: { backgroundColor: colors.border },
  sectionTitle: { fontWeight: "700", marginTop: 20, marginBottom: 12 },
  buttonGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  intentButton: { width: "48%", borderRadius: 8 },
  fullButton: { marginTop: 12, borderRadius: 8 },
  missing: { flex: 1, alignItems: "center", justifyContent: "center", padding: 18, backgroundColor: colors.background }
});
