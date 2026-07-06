import React, { useEffect, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, View } from "react-native";
import { Button, HelperText, Text, TextInput } from "react-native-paper";
import { colors } from "../theme/theme";

const emptyForm = {
  code: "",
  name: "",
  sks: "3",
  lecturer: "",
  note: "",
  schedule: "",
  room: ""
};

export default function CourseFormModal({ visible, course, saving, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (visible) {
      setTouched(false);
      setForm(
        course
          ? {
              code: course.code ?? "",
              name: course.name ?? course.title ?? "",
              sks: String(course.sks ?? course.credits ?? "3"),
              lecturer: course.lecturer ?? "",
              note: course.note ?? course.description ?? "",
              schedule: course.schedule ?? "",
              room: course.room ?? ""
            }
          : emptyForm
      );
    }
  }, [course, visible]);

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const errors = {
    code: !form.code.trim(),
    name: !form.name.trim(),
    sks: Number.isNaN(Number(form.sks)) || Number(form.sks) <= 0,
    lecturer: !form.lecturer.trim()
  };

  const invalid = Object.values(errors).some(Boolean);

  const submit = () => {
    setTouched(true);
    if (invalid) return;
    onSubmit({
      code: form.code.trim().toUpperCase(),
      name: form.name.trim(),
      title: form.name.trim(),
      sks: Number(form.sks),
      credits: Number(form.sks),
      lecturer: form.lecturer.trim(),
      dosen: form.lecturer.trim(),
      note: form.note.trim(),
      description: form.note.trim() || "Belum ada catatan tambahan.",
      schedule: form.schedule.trim() || "Belum dijadwalkan",
      room: form.room.trim() || "Belum ditentukan"
    });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text variant="titleLarge" style={styles.title}>
              {course ? "Edit Mata Kuliah" : "Tambah Mata Kuliah"}
            </Text>
            <Text variant="bodySmall" style={styles.subtitle}>
              Data akan tersimpan ke AsyncStorage dan cache SQLite.
            </Text>
          </View>

          <ScrollView contentContainerStyle={styles.form}>
            <TextInput label="Kode Mata Kuliah" value={form.code} onChangeText={(value) => setField("code", value)} mode="outlined" autoCapitalize="characters" />
            <HelperText type="error" visible={touched && errors.code}>Kode mata kuliah wajib diisi.</HelperText>

            <TextInput label="Nama Mata Kuliah" value={form.name} onChangeText={(value) => setField("name", value)} mode="outlined" />
            <HelperText type="error" visible={touched && errors.name}>Nama mata kuliah wajib diisi.</HelperText>

            <TextInput label="SKS" value={form.sks} onChangeText={(value) => setField("sks", value)} mode="outlined" keyboardType="numeric" />
            <HelperText type="error" visible={touched && errors.sks}>SKS harus berupa angka lebih dari 0.</HelperText>

            <TextInput label="Dosen" value={form.lecturer} onChangeText={(value) => setField("lecturer", value)} mode="outlined" />
            <HelperText type="error" visible={touched && errors.lecturer}>Nama dosen wajib diisi.</HelperText>

            <TextInput label="Jadwal" value={form.schedule} onChangeText={(value) => setField("schedule", value)} mode="outlined" />
            <TextInput label="Ruang" value={form.room} onChangeText={(value) => setField("room", value)} mode="outlined" style={styles.inputGap} />
            <TextInput
              label="Catatan"
              value={form.note}
              onChangeText={(value) => setField("note", value)}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={styles.inputGap}
            />
          </ScrollView>

          <View style={styles.actions}>
            <Button mode="text" onPress={onClose} disabled={saving}>
              Batal
            </Button>
            <Button mode="contained" icon="content-save" onPress={submit} loading={saving} style={styles.saveButton}>
              Simpan
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.45)"
  },
  sheet: {
    maxHeight: "92%",
    backgroundColor: colors.surface,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingTop: 18
  },
  header: { paddingHorizontal: 18, paddingBottom: 8 },
  title: { fontWeight: "700", color: colors.text },
  subtitle: { color: colors.muted, marginTop: 4 },
  form: { paddingHorizontal: 18, paddingBottom: 8 },
  inputGap: { marginTop: 6 },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 10,
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: colors.border
  },
  saveButton: { borderRadius: 8 }
});
