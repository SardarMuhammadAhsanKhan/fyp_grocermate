"use client"
import { View, StyleSheet, Text } from "react-native"
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer"
import { Divider, Avatar, useTheme } from "react-native-paper"

const CustomDrawerContent = (props) => {
  const { user } = props
  const theme = useTheme()

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
        <View style={styles.userInfoSection}>
          <View style={styles.userInfo}>
            <Avatar.Image
              source={{
                uri: user?.photoURL || "https://ui-avatars.com/api/?name=" + (user?.displayName || "User"),
              }}
              size={70}
              style={styles.avatar}
            />
            <View style={styles.userDetails}>
              <Text style={[styles.userName, { color: theme.colors.text }]}>{user?.displayName || "Welcome!"}</Text>
              <Text style={[styles.userEmail, { color: theme.colors.disabled }]}>{user?.email || ""}</Text>
            </View>
          </View>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.drawerItems}>
          <DrawerItemList {...props} />
        </View>

        <Divider style={styles.divider} />

        <View style={styles.preferenceSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.disabled }]}>Smart Shopping Assistant</Text>
          <Text style={[styles.versionText, { color: theme.colors.disabled }]}>Version 1.0.0</Text>
        </View>
      </DrawerContentScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  drawerContent: {
    flex: 1,
  },
  userInfoSection: {
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  userInfo: {
    flexDirection: "column",
    alignItems: "center",
    marginBottom: 8,
  },
  avatar: {
    marginBottom: 12,
    backgroundColor: "#E5E7EB",
  },
  userDetails: {
    alignItems: "center",
  },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
  },
  divider: {
    height: 1,
    marginVertical: 8,
  },
  drawerItems: {
    flex: 1,
    paddingTop: 8,
  },
  preferenceSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "500",
  },
  versionText: {
    fontSize: 12,
  },
})

export default CustomDrawerContent
