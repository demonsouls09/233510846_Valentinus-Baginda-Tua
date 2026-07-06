import React from "react";
import { Alert, ScrollView, StyleSheet } from "react-native";
import { Button, Card, Divider, List, Switch, Text } from "react-native-paper";
import { useEduGuide } from "../context/EduGuideContext";
import { colors, darkColors } from "../theme/theme";

export default function SettingsScreen() {
  const { settings, updateSettings, resetData, saving } = useEduGuide();
  const palette = settings.darkMode ? darkColors : colors;

  const confirmReset = () => {
    Alert.alert("Reset data?", "Semua perubahan lokal akan dikembalikan ke data awal.", [
      { text: "Batal", style: "cancel" },
      { text: "Reset", style: "destructive", onPress: resetData }
    ]);
  };

  return (
    <ScrollView style={[styles.screen, { backgroundColor: palette.background }]} contentContainerStyle={styles.content}>
      <Text variant="headlineSmall" style={[styles.title, { color: palette.text }]}>
        Pengaturan
      </Text>
      <Text variant="bodyMedium" style={[styles.subtitle, { color: palette.muted }]}>
        Data disimpan menggunakan AsyncStorage dan dicache ke SQLite.
      </Text>

      <Card mode="outlined" style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <Card.Content>
          <List.Item
            title="Dark mode"
            description="Simpan preferensi tema aplikasi"
            left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
            right={() => (
              <Switch value={settings.darkMode} onValueChange={(value) => updateSettings({ darkMode: value })} />
            )}
          />
          <Divider />
          <List.Item
            title="Notifikasi"
            description="Simulasi pengaturan pengingat akademik"
            left={(props) => <List.Icon {...props} icon="bell-outline" />}
            right={() => (
              <Switch value={settings.notifications} onValueChange={(value) => updateSettings({ notifications: value })} />
            )}
          />
          <Divider />
          <List.Item
            title="Daftar ringkas"
            description="Tampilkan catatan mata kuliah lebih singkat"
            left={(props) => <List.Icon {...props} icon="format-list-bulleted-square" />}
            right={() => (
              <Switch value={settings.compactList} onValueChange={(value) => updateSettings({ compactList: value })} />
            )}
          />
        </Card.Content>
      </Card>

      <Button mode="outlined" icon="database-refresh" onPress={confirmReset} loading={saving} style={styles.button}>
        Reset Data Lokal
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 18, paddingBottom: 32 },
  title: { fontWeight: "700" },
  subtitle: { marginTop: 6, marginBottom: 14 },
  card: { borderRadius: 8 },
  button: { marginTop: 16, borderRadius: 8 }
});
