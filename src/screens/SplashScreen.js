import React from "react";
import { StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text } from "react-native-paper";
import { colors } from "../theme/theme";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <MaterialCommunityIcons name="school" size={56} color={colors.onPrimary} />
      </View>
      <Text variant="headlineSmall" style={styles.title}>
        Panduan Akademik
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Informasi kuliah dalam satu genggaman
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    padding: 24
  },
  logo: {
    width: 104,
    height: 104,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.16)",
    marginBottom: 20
  },
  title: {
    color: colors.onPrimary,
    fontWeight: "700"
  },
  subtitle: {
    color: "#DDEEE7",
    marginTop: 8,
    textAlign: "center"
  }
});
