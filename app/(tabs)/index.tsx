import { View, Text, StyleSheet, useColorScheme } from "react-native";

export default function HomeScreen() {
  const colorScheme = useColorScheme(); // 'light' | 'dark'
  const isDark = colorScheme === "dark";

  return (
    <View
      style={[styles.container, { backgroundColor: isDark ? "#000" : "#fff" }]}
    >
      <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>
        렌의 첫 Expo 앱 🚀
      </Text>

      <Text style={{ color: isDark ? "#ddd" : "#333" }}>
        다크 모드면 글씨가 흰색!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
});
