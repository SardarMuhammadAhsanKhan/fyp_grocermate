// src/screens/OnboardingScreen.js
import React, { useState, useRef } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { Text, Button } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const onboardingData = [
  {
    id: "1",
    title: "Welcome to GrocerMate",
    description: "Your all-in-one solution for grocery shopping and budget management",
    icon: "bag-outline",
    color: "#4CAF50",
  },
  {
    id: "2",
    title: "Track Your Budget",
    description: "Set budgets and track your spending to save money on groceries",
    icon: "cash-outline",
    color: "#2196F3",
  },
  {
    id: "3",
    title: "Smart Shopping Lists",
    description: "Create and organize shopping lists by categories for efficient shopping",
    icon: "cart-outline",
    color: "#FF9800",
  },
  {
    id: "4",
    title: "Expense Analytics",
    description: "Get insights into your spending habits with detailed analytics",
    icon: "trending-up-outline",
    color: "#9C27B0",
  },
];

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const renderItem = ({ item }) => (
    <View style={[styles.slide, { width }]}>
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={80} color="#fff" />
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      navigation.replace("Login");
    }
  };

  const handleSkip = () => navigation.replace("Login");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: "https://via.placeholder.com/150x40.png?text=GroceryBudget" }}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
      />

      <View style={styles.paginationContainer}>
        {onboardingData.map((_, idx) => (
          <View
            key={idx}
            style={[
              styles.paginationDot,
              idx === currentIndex && styles.activeDot,
              { backgroundColor: idx === currentIndex ? onboardingData[idx].color : "#CCC" },
            ]}
          />
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
        <Button
          mode="contained"
          onPress={handleNext}
          style={[styles.nextButton, { backgroundColor: onboardingData[currentIndex].color }]}
        >
          {currentIndex === onboardingData.length - 1 ? "Get Started" : "Next"}
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:           { flex: 1, backgroundColor: "#fff" },
  header:              { alignItems: "center", paddingVertical: 20 },
  logo:                { width: 150, height: 40 },
  slide:               { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 30 },
  iconContainer:       { width: 160, height: 160, borderRadius: 80, justifyContent: "center", alignItems: "center", marginBottom: 40 },
  title:               { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  description:         { fontSize: 16, textAlign: "center", color: "#666", lineHeight: 24 },
  paginationContainer: { flexDirection: "row", justifyContent: "center", marginVertical: 20 },
  paginationDot:       { width: 10, height: 10, borderRadius: 5, marginHorizontal: 5 },
  activeDot:           { width: 20 },
  buttonContainer:     { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 30, paddingBottom: 30 },
  skipText:            { fontSize: 16, color: "#666" },
  nextButton:          { borderRadius: 25, paddingHorizontal: 20 },
});
