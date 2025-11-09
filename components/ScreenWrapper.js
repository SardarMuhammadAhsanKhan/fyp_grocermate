"use client"
import { View, StyleSheet, ScrollView } from "react-native"
import CustomHeader from "./CustomHeader"

// A wrapper component to provide consistent layout for all screens
const ScreenWrapper = ({ children, title, scrollable = true }) => {
  return (
    <View style={styles.container}>
      <CustomHeader title={title} />
      {scrollable ? (
        <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
          {children}
        </ScrollView>
      ) : (
        <View style={styles.content}>{children}</View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
})

export default ScreenWrapper
