import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StatusBar,
} from "react-native";
import {
  Text,
  Button,
  TextInput,
  Switch,
  Divider,
  Avatar,
  useTheme,
  Card,
} from "react-native-paper";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Custom theme colors
const THEME_COLORS = {
  primary: "#2E7D32", // Green
  secondary: "#1976D2", // Blue
  accent: "#00BFA5", // Teal-Green
  background: "#F5F7FA",
  surface: "#FFFFFF",
  text: "#263238",
  error: "#D32F2F",
};

// Mock user profile data (fallback if no data in AsyncStorage)
const DEFAULT_PROFILE = {
  name: "saad",
  email: "saad@example.com",
  avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
  notificationsEnabled: true,
};

export default function ProfileScreen({ navigation }) {
  const theme = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [name, setName] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [loading, setLoading] = useState(false);

  // Load profile data from AsyncStorage
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem("userProfile");
        if (storedProfile) {
          const profile = JSON.parse(storedProfile);
          setUserProfile(profile);
          setName(profile.name);
          setNotificationsEnabled(profile.notificationsEnabled);
        } else {
          // Use default profile if nothing is stored
          setUserProfile(DEFAULT_PROFILE);
          setName(DEFAULT_PROFILE.name);
          setNotificationsEnabled(DEFAULT_PROFILE.notificationsEnabled);
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
        // Fallback to default profile
        setUserProfile(DEFAULT_PROFILE);
        setName(DEFAULT_PROFILE.name);
        setNotificationsEnabled(DEFAULT_PROFILE.notificationsEnabled);
      }
    };

    loadProfile();
  }, []);

  const updateProfile = async (updatedData) => {
    try {
      const updatedProfile = { ...userProfile, ...updatedData };
      await AsyncStorage.setItem("userProfile", JSON.stringify(updatedProfile));
      return updatedProfile;
    } catch (error) {
      console.error("Failed to save profile:", error);
      throw error;
    }
  };

  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      const updatedProfile = await updateProfile({ 
        name, 
        notificationsEnabled 
      });
      setUserProfile(updatedProfile);
      setIsEditing(false);
      Alert.alert("Success", "Profile updated successfully");
    } catch (e) {
      Alert.alert("Error", "Failed to update profile");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Clear any auth tokens if needed
      await AsyncStorage.removeItem("authToken");
      return true;
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigation.replace("Auth");
    } catch (e) {
      Alert.alert("Error", "Failed to log out");
      console.error(e);
    }
  };

  if (!userProfile) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Loading profile...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: THEME_COLORS.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={THEME_COLORS.primary} />
      
      {/* Fixed Header */}
      <View style={[styles.header, { backgroundColor: THEME_COLORS.primary }]}>
        <Text style={[styles.headerTitle, { color: "#fff" }]}>Profile</Text>
        
        {/* Edit Mode Indicator */}
        {isEditing && (
          <View style={styles.editingIndicator}>
            <Text style={styles.editingText}>Editing Mode</Text>
          </View>
        )}
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollContent}>
        {/* Avatar & Name Card */}
        <Card style={styles.profileCard}>
          <View style={styles.profileSection}>
            <View style={styles.avatarContainer}>
              <Avatar.Image
                size={100}
                source={{
                  uri: userProfile.avatarUrl || "https://randomuser.me/api/portraits/lego/1.jpg",
                }}
                style={styles.avatar}
              />
              {isEditing && (
                <TouchableOpacity 
                  style={[styles.editAvatarButton, { backgroundColor: THEME_COLORS.secondary }]}
                >
                  <Icon name="camera" size={20} color="#fff" />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.profileInfo}>
              {isEditing ? (
                <TextInput
                  label="Name"
                  value={name}
                  onChangeText={setName}
                  mode="outlined"
                  style={styles.input}
                  outlineColor={THEME_COLORS.primary}
                  activeOutlineColor={THEME_COLORS.secondary}
                />
              ) : (
                <Text style={styles.userName}>{userProfile.name}</Text>
              )}
              <Text style={styles.userEmail}>{userProfile.email}</Text>
              
              {/* Edit Profile Button - Visible only when not in edit mode */}
              {!isEditing && (
                <Button 
                  mode="contained" 
                  icon="account-edit" 
                  onPress={() => setIsEditing(true)}
                  style={[styles.editProfileButton, { backgroundColor: THEME_COLORS.secondary }]}
                >
                  Edit Profile
                </Button>
              )}
            </View>
          </View>
        </Card>

        {/* Settings */}
        <Card style={styles.settingsCard}>
          <Card.Title 
            title="Settings" 
            titleStyle={[styles.cardTitle, { color: THEME_COLORS.primary }]} 
            left={(props) => <Icon {...props} name="cog" size={24} color={THEME_COLORS.primary} />}
          />
          <Card.Content>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="bell-outline" size={24} color={THEME_COLORS.secondary} />
                <Text style={styles.settingLabel}>Notifications</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                disabled={!isEditing}
                color={THEME_COLORS.secondary}
              />
            </View>

            <Divider style={styles.itemDivider} />

            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => navigation.navigate("Preferences")}
            >
              <View style={styles.settingInfo}>
                <Icon name="food-apple-outline" size={24} color={THEME_COLORS.secondary} />
                <Text style={styles.settingLabel}>Food Preferences</Text>
              </View>
              <Icon name="chevron-right" size={24} color={THEME_COLORS.primary} />
            </TouchableOpacity>

            <Divider style={styles.itemDivider} />

            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => navigation.navigate("PaymentMethods")}
            >
              <View style={styles.settingInfo}>
                <Icon name="credit-card-outline" size={24} color={THEME_COLORS.secondary} />
                <Text style={styles.settingLabel}>Payment Methods</Text>
              </View>
              <Icon name="chevron-right" size={24} color={THEME_COLORS.primary} />
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* Help & Support */}
        <Card style={styles.settingsCard}>
          <Card.Title 
            title="Help & Support" 
            titleStyle={[styles.cardTitle, { color: THEME_COLORS.primary }]}
            left={(props) => <Icon {...props} name="help-circle" size={24} color={THEME_COLORS.primary} />}
          />
          <Card.Content>
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => navigation.navigate("HelpCenter")}
            >
              <View style={styles.settingInfo}>
                <Icon name="help-circle-outline" size={24} color={THEME_COLORS.secondary} />
                <Text style={styles.settingLabel}>Help Center</Text>
              </View>
              <Icon name="chevron-right" size={24} color={THEME_COLORS.primary} />
            </TouchableOpacity>

            <Divider style={styles.itemDivider} />

            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => navigation.navigate("PrivacyPolicy")}
            >
              <View style={styles.settingInfo}>
                <Icon name="shield-outline" size={24} color={THEME_COLORS.secondary} />
                <Text style={styles.settingLabel}>Privacy Policy</Text>
              </View>
              <Icon name="chevron-right" size={24} color={THEME_COLORS.primary} />
            </TouchableOpacity>

            <Divider style={styles.itemDivider} />

            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => navigation.navigate("TermsOfService")}
            >
              <View style={styles.settingInfo}>
                <Icon name="file-document-outline" size={24} color={THEME_COLORS.secondary} />
                <Text style={styles.settingLabel}>Terms of Service</Text>
              </View>
              <Icon name="chevron-right" size={24} color={THEME_COLORS.primary} />
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* Actions */}
        <View style={styles.actionButtons}>
          {!isEditing && (
            <Button
              mode="contained"
              onPress={handleLogout}
              style={[styles.button, { backgroundColor: THEME_COLORS.error }]}
              contentStyle={styles.buttonContent}
              icon="logout"
            >
              Log Out
            </Button>
          )}
          {isEditing && (
            <View style={styles.editActionButtons}>
              <Button
                mode="outlined"
                onPress={() => setIsEditing(false)}
                style={[styles.cancelButton, { borderColor: THEME_COLORS.error }]}
                textColor={THEME_COLORS.error}
                contentStyle={styles.buttonContent}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleSaveProfile}
                loading={loading}
                style={[styles.saveButton, { backgroundColor: THEME_COLORS.primary }]}
                contentStyle={styles.buttonContent}
              >
                Save Changes
              </Button>
            </View>
          )}
        </View>
      </ScrollView>
      
      {/* Removed the Floating Action Button (FAB) as requested */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    height: 60,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },
  editingIndicator: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  editingText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  scrollContent: {
    flex: 1,
  },
  profileCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    elevation: 4,
  },
  profileSection: {
    alignItems: "center",
    padding: 20,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 15,
  },
  avatar: {
    borderWidth: 4,
    borderColor: '#fff',
    elevation: 5,
  },
  editAvatarButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  profileInfo: {
    alignItems: "center",
    width: '100%',
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  editProfileButton: {
    marginTop: 10,
    paddingHorizontal: 16,
  },
  input: {
    width: "100%",
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  settingsCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingLabel: {
    fontSize: 16,
    marginLeft: 15,
  },
  itemDivider: {
    marginVertical: 8,
  },
  actionButtons: {
    padding: 20,
    marginBottom: 20,
  },
  editActionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    borderRadius: 8,
  },
  saveButton: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 8,
  },
  cancelButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});