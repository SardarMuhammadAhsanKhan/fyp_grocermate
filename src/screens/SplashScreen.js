// src/screens/SplashScreen.js
import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, Easing, Image, SafeAreaView } from "react-native";
import { Text } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";

export default function SplashScreen({ navigation }) {
  // useRef so these never change identity
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const translateYAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // run animations in parallel
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.elastic(1),
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    // navigate after a delay
    const timer = setTimeout(() => {
      navigation.replace("Onboarding");
    }, 2500);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, translateYAnim, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }, { translateY: translateYAnim }],
          },
        ]}
      >
        <View style={styles.logoBackground}>
          <Ionicons name="bag-outline" size={80} color="#fff" />
        </View>
        <Image
          source={{ uri: "https://via.placeholder.com/200x60.png?text=GroceryBudget" }}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.appName}>GrocerMate</Text>
        <Text style={styles.tagline}>Shop smart, save more</Text>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
  },
  logoBackground: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 200,
    height: 60,
    marginBottom: 10,
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
  },
});
