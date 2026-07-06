import React, { useMemo, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Card, Chip, FAB, Searchbar, SegmentedButtons, Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import CourseFormModal from "../components/CourseFormModal";
import { useEduGuide } from "../context/EduGuideContext";
import { colors } from "../theme/theme";

export default function CoursesScreen() {
  const navigation = useNavigation();
  const { courses, student, settings, loading, saving, error, hydrate, addCourse } = useEduGuide();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [formVisible, setFormVisible] = useState(false);

  const filteredCourses = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesKeyword = [course.code, course.name, course.title, course.lecturer, course.note]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(keyword);
      const sks = Number(course.sks ?? course.credits ?? 0);
      const matchesFilter = filter === "all" || (filter === "high" ? sks >= 3 : sks < 3);
      return matchesKeyword && matchesFilter;
    });
  }, [courses, filter, query]);

  const submitCourse = async (payload) => {
    const created = await addCourse(payload);
    setFormVisible(false);
    navigation.navigate("CourseDetail", { courseId: created.id });
  };

  const renderItem = ({ item }) => (
    <Card
      style={styles.card}
      mode="elevated"
      onPress={() => navigation.navigate("CourseDetail", { courseId: item.id, student })}
    >
      <Card.Content>
        <View style={styles.cardHeader}>
          <View style={styles.codeBadge}>
            <Text variant="labelLarge" style={styles.codeText}>
              {item.code}
            </Text>
          </View>
          <Text variant="labelLarge" style={styles.credits}>
            {item.sks ?? item.credits} SKS
          </Text>
        </View>
        <Text variant="titleMedium" style={styles.title}>
          {item.name ?? item.title}
        </Text>
        <View style={styles.metaRow}>
          <MaterialCommunityIcons name="account-tie" size={18} color={colors.muted} />
          <Text variant="bodySmall" style={styles.metaText}>
            {item.lecturer}
          </Text>
        </View>
        <View style={styles.metaRow}>
          <MaterialCommunityIcons name="clock-outline" size={18} color={colors.muted} />
          <Text variant="bodySmall" style={styles.metaText}>
            {item.schedule}
          </Text>
        </View>
        {!settings.compactList ? (
          <Text variant="bodySmall" style={styles.note} numberOfLines={2}>
            {item.note || item.description || "Belum ada catatan."}
          </Text>
        ) : null}
        <Button mode="text" icon="chevron-right" contentStyle={styles.detailButton}>
          Detail
        </Button>
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator />
        <Text style={styles.loadingText}>Memuat data lokal...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.screen}
        contentContainerStyle={styles.content}
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={hydrate} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text variant="headlineSmall" style={styles.headerTitle}>
              Mata Kuliah Tersimpan
            </Text>
            <Text variant="bodyMedium" style={styles.headerText}>
              Tambah, cari, filter, edit, dan hapus mata kuliah. Semua data tersimpan di perangkat.
            </Text>
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Searchbar placeholder="Cari kode, nama, dosen, catatan" value={query} onChangeText={setQuery} style={styles.search} />
            <SegmentedButtons
              value={filter}
              onValueChange={setFilter}
              style={styles.segment}
              buttons={[
                { value: "all", label: "Semua" },
                { value: "high", label: "3+ SKS" },
                { value: "low", label: "<3 SKS" }
              ]}
            />
            <View style={styles.statsRow}>
              <Chip icon="database">{courses.length} tersimpan</Chip>
              <Chip icon="filter">{filteredCourses.length} tampil</Chip>
            </View>
          </View>
        }
        ListEmptyComponent={
          <Card mode="outlined" style={styles.emptyCard}>
            <Card.Content>
              <Text variant="titleMedium">Tidak ada mata kuliah</Text>
              <Text variant="bodyMedium" style={styles.headerText}>
                Ubah kata kunci/filter atau tambahkan mata kuliah baru.
              </Text>
            </Card.Content>
          </Card>
        }
      />

      <FAB icon="plus" label="Tambah" onPress={() => setFormVisible(true)} style={styles.fab} loading={saving} />
      <CourseFormModal visible={formVisible} saving={saving} onClose={() => setFormVisible(false)} onSubmit={submitCourse} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 32 },
  header: { marginBottom: 12 },
  headerTitle: { fontWeight: "700", color: colors.text },
  headerText: { color: colors.muted, marginTop: 6 },
  search: { marginTop: 14, borderRadius: 8, backgroundColor: colors.surface },
  segment: { marginTop: 12 },
  statsRow: { flexDirection: "row", gap: 8, marginTop: 12, flexWrap: "wrap" },
  error: { color: "#BA1A1A", marginTop: 10 },
  card: { marginBottom: 12, borderRadius: 8 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  codeBadge: { backgroundColor: colors.surfaceVariant, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  codeText: { color: colors.primary, fontWeight: "700" },
  credits: { color: colors.secondary },
  title: { fontWeight: "700", marginTop: 12, marginBottom: 8 },
  metaRow: { flexDirection: "row", gap: 8, alignItems: "center", marginTop: 6 },
  metaText: { color: colors.muted, flex: 1 },
  note: { color: colors.muted, marginTop: 10, lineHeight: 18 },
  detailButton: { justifyContent: "flex-end" },
  emptyCard: { borderRadius: 8 },
  fab: { position: "absolute", right: 18, bottom: 18, borderRadius: 16 },
  loading: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background },
  loadingText: { marginTop: 10, color: colors.muted }
});
