"use client"
import { View, Text, StyleSheet, StatusBar, Platform } from "react-native"
import { useTheme } from "react-native-paper"
import { ShoppingBag } from "react-native-feather"

const CustomHeader = ({ title = "Smart Shopping" }) => {
  const theme = useTheme()

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderBottomColor: "rgba(0,0,0,0.05)",
        },
      ]}
    >
      <StatusBar backgroundColor={theme.colors.surface} barStyle="dark-content" />
      <View style={styles.headerContent}>
        <ShoppingBag stroke={theme.colors.primary} width={24} height={24} strokeWidth={2} />
        <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      </View>
    </View>
  )
}

const STATUSBAR_HEIGHT = Platform.OS === "ios" ? 44 : StatusBar.currentHeight
const HEADER_HEIGHT = Platform.OS === "ios" ? 44 : 56

const styles = StyleSheet.create({
  container: {
    height: HEADER_HEIGHT + STATUSBAR_HEIGHT,
    paddingTop: STATUSBAR_HEIGHT,
    borderBottomWidth: 1,
    elevation: 0,
    shadowOpacity: 0,
  },
  headerContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 12,
  },
})

export default CustomHeader
