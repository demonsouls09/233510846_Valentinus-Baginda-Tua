import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Avatar, Button, Card, List, Text, TextInput } from "react-native-paper";
import { useEduGuide } from "../context/EduGuideContext";
import { colors } from "../theme/theme";

export default function ProfileScreen() {
  const { student, saving, updateStudent } = useEduGuide();
  const [form, setForm] = useState(student);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setForm(student);
  }, [student]);

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const saveProfile = async () => {
    await updateStudent({
      name: form.name.trim(),
      npm: form.npm.trim(),
      semester: form.semester.trim(),
      program: form.program.trim(),
      email: form.email.trim(),
      campus: form.campus.trim(),
      advisor: form.advisor.trim()
    });
    setEditing(false);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.profileHeader}>
        <Avatar.Text size={76} label="VB" style={styles.avatar} />
        <Text variant="headlineSmall" style={styles.name}>
          {student.name}
        </Text>
        <Text variant="bodyMedium" style={styles.meta}>
          {student.npm}
        </Text>
      </View>

      <Card mode="outlined" style={styles.card}>
        <Card.Content>
          <List.Item title="Program Studi" description={student.program} left={(props) => <List.Icon {...props} icon="domain" />} />
          <List.Item title="Semester" description={student.semester} left={(props) => <List.Icon {...props} icon="counter" />} />
          <List.Item title="Email" description={student.email} left={(props) => <List.Icon {...props} icon="email" />} />
          <List.Item title="Kampus" description={student.campus} left={(props) => <List.Icon {...props} icon="school" />} />
          <List.Item title="Dosen Wali" description={student.advisor} left={(props) => <List.Icon {...props} icon="account-tie" />} />
        </Card.Content>
      </Card>

      <Card mode="outlined" style={styles.card}>
        <Card.Content>
          <View style={styles.rowBetween}>
            <Text variant="titleMedium" style={styles.formTitle}>
              Data Storage Mahasiswa
            </Text>
            <Button mode="text" icon={editing ? "close" : "pencil"} onPress={() => setEditing((value) => !value)}>
              {editing ? "Batal" : "Edit"}
            </Button>
          </View>

          {editing ? (
            <View style={styles.form}>
              <TextInput label="Nama" mode="outlined" value={form.name} onChangeText={(value) => setField("name", value)} />
              <TextInput label="NIM/NPM" mode="outlined" value={form.npm} onChangeText={(value) => setField("npm", value)} />
              <TextInput label="Semester" mode="outlined" value={form.semester} onChangeText={(value) => setField("semester", value)} keyboardType="numeric" />
              <TextInput label="Program Studi" mode="outlined" value={form.program} onChangeText={(value) => setField("program", value)} />
              <TextInput label="Email" mode="outlined" value={form.email} onChangeText={(value) => setField("email", value)} keyboardType="email-address" />
              <TextInput label="Kampus" mode="outlined" value={form.campus} onChangeText={(value) => setField("campus", value)} />
              <TextInput label="Dosen Wali" mode="outlined" value={form.advisor} onChangeText={(value) => setField("advisor", value)} />
              <Button mode="contained" icon="content-save" onPress={saveProfile} loading={saving} style={styles.saveButton}>
                Simpan Profil
              </Button>
            </View>
          ) : (
            <Text variant="bodyMedium" style={styles.meta}>
              Nama, NIM/NPM, dan semester disimpan permanen menggunakan AsyncStorage.
            </Text>
          )}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 32 },
  profileHeader: {
    alignItems: "center",
    padding: 24,
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border
  },
  avatar: { backgroundColor: colors.primary },
  name: { marginTop: 12, fontWeight: "700", color: colors.text, textAlign: "center" },
  meta: { color: colors.muted, marginTop: 4 },
  card: { marginTop: 14, borderRadius: 8 },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  formTitle: { fontWeight: "700" },
  form: { gap: 10, marginTop: 8 },
  saveButton: { borderRadius: 8, marginTop: 6 }
});
