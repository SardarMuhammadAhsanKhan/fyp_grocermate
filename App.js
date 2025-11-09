"use client"

import { useRef } from "react"
import { View, ActivityIndicator, StyleSheet } from "react-native"
import { NavigationContainer, DrawerActions } from "@react-navigation/native"
import { createStackNavigator } from "@react-navigation/stack"
import { createDrawerNavigator } from "@react-navigation/drawer"
import { Provider as PaperProvider, FAB, useTheme, DefaultTheme, configureFonts } from "react-native-paper"
import { Home, User, DollarSign, ShoppingCart, Heart, List, BarChart2 } from "react-native-feather"

// Screens
import LoginScreen from "./src/screens/LoginScreen"
import SignupScreen from "./src/screens/SignupScreen"
import ForgotPasswordScreen from "./src/screens/ForgotPasswordScreen"
import HomeScreen from "./src/screens/HomeScreen"
import SplashScreen from "./src/screens/SplashScreen"
import OnboardingScreen from "./src/screens/OnboardingScreen"
import ProfileScreen from "./src/screens/ProfileScreen"
import BudgetTrackingScreen from "./src/screens/BudgetTrackingScreen"
import PriceComparisonScreen from "./src/screens/PriceComparisonScreen"
import NutritionalValueScreen from "./src/screens/NutritionalValueScreen"
import RecommendationsScreen from "./src/screens/RecommendationsScreen"
import ShoppingListScreen from "./src/screens/ShoppingListScreen"

// Auth context
import { AuthProvider, useAuth } from "./src/context/AuthContext"

// Custom drawer component
import CustomDrawerContent from "./components/CustomDrawerContent"

// Navigators
const Stack = createStackNavigator()
const Drawer = createDrawerNavigator()

// Custom theme
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#4F46E5", // Indigo
    accent: "#10B981", // Emerald
    background: "#F9FAFB",
    surface: "#FFFFFF",
    text: "#111827",
    disabled: "#9CA3AF",
    placeholder: "#6B7280",
    backdrop: "rgba(0, 0, 0, 0.5)",
  },
  fonts: configureFonts({
    default: {
      regular: {
        fontFamily: "System",
        fontWeight: "400",
      },
      medium: {
        fontFamily: "System",
        fontWeight: "500",
      },
      light: {
        fontFamily: "System",
        fontWeight: "300",
      },
      thin: {
        fontFamily: "System",
        fontWeight: "100",
      },
    },
  }),
}

export default function App() {
  const navigationRef = useRef()
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <NavigationContainer ref={navigationRef}>
          <RootNavigator navigationRef={navigationRef} />
        </NavigationContainer>
      </AuthProvider>
    </PaperProvider>
  )
}

function RootNavigator({ navigationRef }) {
  const { user, loading } = useAuth()
  const theme = useTheme()

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    )
  }

  if (user) {
    return (
      <>
        <Drawer.Navigator
          initialRouteName="Home"
          drawerContent={(props) => <CustomDrawerContent {...props} user={user} />}
          screenOptions={{
            headerShown: false, // Keep headers hidden, we're using our custom header
            drawerActiveBackgroundColor: theme.colors.primary,
            drawerActiveTintColor: "#FFFFFF",
            drawerInactiveTintColor: theme.colors.text,
            drawerLabelStyle: {
              marginLeft: -5, // Reduced from -20 to fix logo overlap
              fontSize: 15,
              fontWeight: "500",
              letterSpacing: 0.3, // Added subtle letter spacing
              paddingVertical: 2, // Added vertical padding
              fontFamily: "System",
              opacity: 0.9, // Slightly reduced opacity for subtle look
            },
            drawerItemStyle: {
              borderRadius: 8, // Rounded corners for menu items
              marginVertical: 2, // Space between items
              paddingLeft: 8, // Left padding for items
            },
            drawerContentContainerStyle: {
              paddingTop: 10, // Add some padding at the top
            },
          }}
        >
          <Drawer.Screen
            name="Home"
            component={HomeScreen}
            options={{
              drawerIcon: ({ color }) => <Home stroke={color} width={22} height={22} />,
            }}
          />
          <Drawer.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              drawerIcon: ({ color }) => <User stroke={color} width={22} height={22} />,
            }}
          />
          <Drawer.Screen
            name="BudgetTracking"
            component={BudgetTrackingScreen}
            options={{
              title: "Budget Tracking",
              drawerIcon: ({ color }) => <DollarSign stroke={color} width={22} height={22} />,
            }}
          />
          <Drawer.Screen
            name="PriceComparison"
            component={PriceComparisonScreen}
            options={{
              title: "Price Comparison",
              drawerIcon: ({ color }) => <BarChart2 stroke={color} width={22} height={22} />,
            }}
          />
          <Drawer.Screen
            name="NutritionalValue"
            component={NutritionalValueScreen}
            options={{
              title: "Nutrition Info",
              drawerIcon: ({ color }) => <Heart stroke={color} width={22} height={22} />,
            }}
          />
          <Drawer.Screen
            name="Recommendations"
            component={RecommendationsScreen}
            options={{
              drawerIcon: ({ color }) => <List stroke={color} width={22} height={22} />,
            }}
          />
          <Drawer.Screen
            name="ShoppingList"
            component={ShoppingListScreen}
            options={{
              title: "Shopping List",
              drawerIcon: ({ color }) => <ShoppingCart stroke={color} width={22} height={22} />,
            }}
          />
        </Drawer.Navigator>
        <FAB
          style={styles.fab}
          icon="menu"
          color="#FFFFFF"
          onPress={() => navigationRef.current?.dispatch(DrawerActions.openDrawer())}
        />
      </>
    )
  }

  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false, // Hide default headers for auth screens too
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  )
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    left: 24,
    backgroundColor: "#4F46E5",
    borderRadius: 28,
    elevation: 6,
    width: 56,
    height: 56,
    justifyContent: "center",
    alignItems: "center",
  },
})