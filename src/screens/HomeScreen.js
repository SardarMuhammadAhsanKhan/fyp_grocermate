"use client"
import { View, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Platform, StatusBar } from "react-native"
import { Text, Card, useTheme, Avatar } from "react-native-paper"
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons"
import CustomHeader from "../../components/CustomHeader"

const { width } = Dimensions.get("window")

// Custom theme colors
const themeColors = {
  primary: "#0CAA6E", // Vibrant green
  primaryLight: "#E7F7F0", // Light green background
  secondary: "#1E88E5", // Vibrant blue
  secondaryLight: "#E3F2FD", // Light blue background
  accent: "#00BCD4", // Teal accent
  background: "#F8FAFC", // Light background with slight blue tint
  cardBackground: "#FFFFFF",
  textDark: "#1E293B", // Slate 800
  textMedium: "#64748B", // Slate 500
  textLight: "#FFFFFF",
  error: "#EF4444", // Red
  success: "#10B981", // Green
  warning: "#F59E0B", // Amber
  border: "#E2E8F0", // Slate 200
}

export default function HomeScreen({ navigation }) {
  const theme = useTheme()
  const userProfile = { name: "Saad" } // Hardcoded user name

  // Budget calculations (hardcoded)
  const budgetAmount = 100
  const totalSpent = 30
  const remaining = budgetAmount - totalSpent
  const budgetPct = budgetAmount > 0 ? (totalSpent / budgetAmount) * 100 : 0

  // Custom progress bar to avoid using React Native Paper's ProgressBar
  const CustomProgressBar = ({ progress, color, style }) => {
    const percentage = `${Math.min(progress * 100, 100)}%`
    return (
      <View style={[styles.customProgressContainer, style]}>
        <View style={[styles.customProgressFill, { width: percentage, backgroundColor: color }]} />
      </View>
    )
  }

  // Recommended grocery items based on past purchases
  const recommendedItems = [
    {
      id: 1,
      name: "Organic Apples",
      price: 3.99,
      oldPrice: 4.99,
      image: "food-apple",
      store: "Whole Foods",
      nutritionRating: 4.5,
    },
    {
      id: 2,
      name: "Whole Grain Bread",
      price: 4.5,
      oldPrice: null,
      image: "bread-slice",
      store: "Trader Joe's",
      nutritionRating: 4.0,
    },
    {
      id: 3,
      name: "Greek Yogurt",
      price: 5.99,
      oldPrice: 6.99,
      image: "cup",
      store: "Kroger",
      nutritionRating: 4.2,
    },
    {
      id: 4,
      name: "Spinach",
      price: 2.99,
      oldPrice: 3.49,
      image: "leaf",
      store: "Sprouts",
      nutritionRating: 5.0,
    },
  ]

  // Price comparison deals
  const priceComparisonDeals = [
    {
      id: 1,
      name: "Organic Milk",
      bestPrice: 3.99,
      bestStore: "Trader Joe's",
      otherPrices: [
        { store: "Whole Foods", price: 4.99 },
        { store: "Kroger", price: 4.49 },
      ],
    },
    {
      id: 2,
      name: "Cage-Free Eggs",
      bestPrice: 4.29,
      bestStore: "Sprouts",
      otherPrices: [
        { store: "Whole Foods", price: 5.49 },
        { store: "Trader Joe's", price: 4.99 },
      ],
    },
  ]

  // Nutritional highlights
  const nutritionalHighlights = [
    {
      id: 1,
      name: "Increase Protein",
      description: "Add more protein to your diet",
      icon: "food-steak",
      color: "#9C27B0",
    },
    {
      id: 2,
      name: "Reduce Sugar",
      description: "Lower your sugar intake",
      icon: "cube-outline",
      color: "#F44336",
    },
    {
      id: 3,
      name: "More Fiber",
      description: "Add fiber-rich foods",
      icon: "grain",
      color: "#FF9800",
    },
  ]

  // Shopping list preview
  const shoppingListPreview = [
    { id: 1, name: "Milk", checked: true },
    { id: 2, name: "Eggs", checked: false },
    { id: 3, name: "Bananas", checked: false },
    { id: 4, name: "Chicken", checked: false },
  ]

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <CustomHeader title="Smart Shopping" />

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Welcome Banner */}
        <View style={[styles.welcomeBanner, { backgroundColor: themeColors.primary }]}>
          <View style={styles.welcomeContent}>
            <View>
              <Text style={styles.greeting}>Hello, {userProfile.name.split(" ")[0]}!</Text>
              <Text style={styles.date}>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </Text>
            </View>
            <TouchableOpacity style={styles.profileButton}>
              <Avatar.Text
                size={40}
                label={userProfile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
                color={themeColors.primary}
                style={{ backgroundColor: themeColors.textLight }}
              />
            </TouchableOpacity>
          </View>

          {/* Budget Summary Card - Elevated above the banner */}
          <Card style={styles.budgetSummaryCard}>
            <Card.Content>
              <View style={styles.budgetCardHeader}>
                <Text style={styles.budgetCardTitle}>Grocery Budget</Text>
                <TouchableOpacity onPress={() => navigation.navigate("BudgetScreen")}>
                  <Text style={styles.viewDetailsText}>View Details</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.budgetAmountRow}>
                <Text style={styles.totalBudgetAmount}>${budgetAmount.toFixed(2)}</Text>
                <View style={styles.remainingContainer}>
                  <Text style={styles.remainingLabel}>Remaining</Text>
                  <Text
                    style={[
                      styles.remainingAmount,
                      { color: remaining < 50 ? themeColors.error : themeColors.success },
                    ]}
                  >
                    ${remaining.toFixed(2)}
                  </Text>
                </View>
              </View>

              <View style={styles.progressContainer}>
                <CustomProgressBar
                  progress={totalSpent / budgetAmount}
                  color={budgetPct > 90 ? themeColors.error : themeColors.secondary}
                  style={styles.progressBar}
                />
                <View style={styles.spentTextContainer}>
                  <Text style={styles.spentText}>
                    <Text style={styles.spentAmount}>${totalSpent.toFixed(2)}</Text> spent
                  </Text>
                  <Text style={styles.percentageText}>{Math.round(budgetPct)}%</Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          {/* Quick Actions */}
          <View style={styles.quickActionsContainer}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.quickActionsScroll}
            >
              {[
                {
                  icon: "cart-outline",
                  label: "Track Budget",
                  color: themeColors.primary,
                  bgColor: themeColors.primaryLight,
                  onPress: () => navigation.navigate("BudgetTracking"),
                },
                {
                  icon: "format-list-bulleted",
                  label: "Shopping List",
                  color: themeColors.secondary,
                  bgColor: themeColors.secondaryLight,
                  onPress: () => navigation.navigate("ShoppingList"),
                },
                {
                  icon: "tag-outline",
                  label: "Price Compare",
                  color: "#9C27B0",
                  bgColor: "#F3E5F5",
                  onPress: () => navigation.navigate("PriceComparison"),
                },
                {
                  icon: "nutrition",
                  label: "Nutrition",
                  color: "#FF9800",
                  bgColor: "#FFF3E0",
                  onPress: () => navigation.navigate("NutritionalValue"),
                },
                {
                  icon: "history",
                  label: "Recommendation",
                  color: "#607D8B",
                  bgColor: "#ECEFF1",
                  onPress: () => navigation.navigate("Recommendations"),
                },
              ].map((action, index) => (
                <TouchableOpacity key={index} style={styles.quickActionButton} onPress={action.onPress}>
                  <View style={[styles.quickActionIconContainer, { backgroundColor: action.bgColor }]}>
                    <Icon name={action.icon} size={24} color={action.color} />
                  </View>
                  <Text style={styles.quickActionLabel}>{action.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Smart Recommendations */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Smart Recommendations</Text>
              <TouchableOpacity onPress={() => navigation.navigate("Recommendation")}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionSubtitle}>Based on your shopping habits</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recommendedScrollContent}
            >
              {recommendedItems.map((item, index) => (
                <Card key={index} style={styles.recommendedItemCard}>
                  <View style={styles.recommendedItemImageContainer}>
                    <Icon name={item.image} size={40} color={themeColors.primary} />
                    {item.oldPrice && (
                      <View style={styles.discountTag}>
                        <Text style={styles.discountText}>
                          {Math.round((1 - item.price / item.oldPrice) * 100)}% off
                        </Text>
                      </View>
                    )}
                  </View>
                  <Card.Content style={styles.recommendedItemContent}>
                    <Text style={styles.recommendedItemName}>{item.name}</Text>
                    <View style={styles.priceContainer}>
                      <Text style={styles.recommendedItemPrice}>${item.price.toFixed(2)}</Text>
                      {item.oldPrice && <Text style={styles.oldPrice}>${item.oldPrice.toFixed(2)}</Text>}
                    </View>
                    <View style={styles.storeContainer}>
                      <Icon name="store" size={12} color={themeColors.textMedium} />
                      <Text style={styles.storeText}>{item.store}</Text>
                    </View>
                    <View style={styles.nutritionContainer}>
                      <Icon name="star" size={12} color="#FFC107" />
                      <Text style={styles.nutritionText}>Nutrition: {item.nutritionRating.toFixed(1)}</Text>
                    </View>
                    <TouchableOpacity style={styles.addButton}>
                      <Icon name="plus" size={16} color={themeColors.textLight} />
                    </TouchableOpacity>
                  </Card.Content>
                </Card>
              ))}
            </ScrollView>
          </View>

          {/* Price Comparison */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Price Comparison</Text>
              <TouchableOpacity onPress={() => navigation.navigate("PriceComparison")}>
                <Text style={styles.seeAllText}>View More</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionSubtitle}>Best deals across stores</Text>

            {priceComparisonDeals.map((deal, index) => (
              <Card key={index} style={styles.priceComparisonCard}>
                <Card.Content>
                  <View style={styles.priceComparisonHeader}>
                    <Text style={styles.priceComparisonItemName}>{deal.name}</Text>
                    <View style={styles.bestPriceTag}>
                      <Text style={styles.bestPriceText}>Best Price</Text>
                    </View>
                  </View>

                  <View style={styles.priceComparisonDetails}>
                    <View style={styles.bestStoreContainer}>
                      <Text style={styles.bestStorePrice}>${deal.bestPrice.toFixed(2)}</Text>
                      <Text style={styles.bestStoreName}>{deal.bestStore}</Text>
                    </View>

                    <View style={styles.otherPricesContainer}>
                      {deal.otherPrices.map((store, idx) => (
                        <View key={idx} style={styles.otherPriceItem}>
                          <Text style={styles.otherStoreName}>{store.store}</Text>
                          <Text style={styles.otherStorePrice}>${store.price.toFixed(2)}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <TouchableOpacity style={styles.addToListButton}>
                    <Icon name="plus" size={14} color={themeColors.textLight} style={styles.addToListIcon} />
                    <Text style={styles.addToListText}>Add to List</Text>
                  </TouchableOpacity>
                </Card.Content>
              </Card>
            ))}
          </View>

          {/* Nutritional Insights */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Nutritional Insights</Text>
              <TouchableOpacity onPress={() => navigation.navigate("NutritionalValue")}>
                <Text style={styles.seeAllText}>View All</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionSubtitle}>Personalized for your health goals</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.nutritionScrollContent}
            >
              {nutritionalHighlights.map((highlight, index) => (
                <TouchableOpacity key={index} style={styles.nutritionCard}>
                  <View style={[styles.nutritionIconContainer, { backgroundColor: highlight.color }]}>
                    <Icon name={highlight.icon} size={24} color="#fff" />
                  </View>
                  <Text style={styles.nutritionCardTitle}>{highlight.name}</Text>
                  <Text style={styles.nutritionCardDescription}>{highlight.description}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Shopping List Preview */}
          <View style={[styles.sectionContainer, { marginBottom: 20 }]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Shopping List</Text>
              <TouchableOpacity onPress={() => navigation.navigate("ShoppingList")}>
                <Text style={styles.seeAllText}>View Full List</Text>
              </TouchableOpacity>
            </View>

            <Card style={styles.shoppingListCard}>
              <Card.Content>
                {shoppingListPreview.map((item, index) => (
                  <View key={index} style={styles.shoppingListItem}>
                    <View style={styles.checkboxContainer}>
                      <View
                        style={[
                          styles.checkbox,
                          item.checked
                            ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                            : {},
                        ]}
                      >
                        {item.checked && <Icon name="check" size={14} color="#fff" />}
                      </View>
                      <Text style={[styles.shoppingListItemText, item.checked ? styles.shoppingListItemChecked : {}]}>
                        {item.name}
                      </Text>
                    </View>
                    <TouchableOpacity>
                      <Icon name="information-outline" size={18} color={themeColors.textMedium} />
                    </TouchableOpacity>
                  </View>
                ))}

                <TouchableOpacity
                  style={styles.viewFullListButton}
                  onPress={() => navigation.navigate("ShoppingList")}
                >
                  <Text style={styles.viewFullListText}>View Full Shopping List</Text>
                  <Icon name="chevron-right" size={18} color={themeColors.secondary} />
                </TouchableOpacity>
              </Card.Content>
            </Card>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

const STATUSBAR_HEIGHT = Platform.OS === "ios" ? 44 : StatusBar.currentHeight || 0
const HEADER_HEIGHT = Platform.OS === "ios" ? 44 : 56

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.background,
  },
  scrollContainer: {
    flex: 1,
  },
  welcomeBanner: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 80, // Extra space for the overlapping card
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  welcomeContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: themeColors.textLight,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
  },
  profileButton: {
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
    padding: 2,
  },
  budgetSummaryCard: {
    marginHorizontal: 20,
    borderRadius: 16,
    elevation: 4,
    marginBottom: -60, // Make it overlap with the content below
    backgroundColor: themeColors.cardBackground,
  },
  budgetCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  budgetCardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: themeColors.textDark,
  },
  viewDetailsText: {
    fontSize: 14,
    color: themeColors.secondary,
    fontWeight: "500",
  },
  budgetAmountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  totalBudgetAmount: {
    fontSize: 28,
    fontWeight: "bold",
    color: themeColors.textDark,
  },
  remainingContainer: {
    alignItems: "flex-end",
  },
  remainingLabel: {
    fontSize: 12,
    color: themeColors.textMedium,
    marginBottom: 2,
  },
  remainingAmount: {
    fontSize: 18,
    fontWeight: "bold",
  },
  progressContainer: {
    marginBottom: 5,
  },
  // Custom progress bar styles
  customProgressContainer: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(0,0,0,0.05)",
    overflow: "hidden",
  },
  customProgressFill: {
    height: "100%",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  spentTextContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  spentText: {
    fontSize: 13,
    color: themeColors.textMedium,
  },
  spentAmount: {
    fontWeight: "bold",
    color: themeColors.textDark,
  },
  percentageText: {
    fontSize: 13,
    fontWeight: "bold",
    color: themeColors.textDark,
  },
  mainContent: {
    paddingTop: 70, // Space for the overlapping budget card
    paddingHorizontal: 20,
  },
  quickActionsContainer: {
    marginBottom: 24,
  },
  quickActionsScroll: {
    paddingVertical: 8,
    paddingRight: 20,
  },
  quickActionButton: {
    alignItems: "center",
    marginRight: 16,
    width: 80,
  },
  quickActionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: themeColors.textDark,
    textAlign: "center",
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: themeColors.textDark,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: themeColors.textMedium,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: themeColors.secondary,
    fontWeight: "600",
  },
  recommendedScrollContent: {
    paddingBottom: 8,
    paddingRight: 20,
  },
  recommendedItemCard: {
    width: 160,
    borderRadius: 16,
    marginRight: 16,
    overflow: "hidden",
    elevation: 2,
  },
  recommendedItemImageContainer: {
    height: 100,
    backgroundColor: themeColors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  discountTag: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: themeColors.error,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: themeColors.textLight,
    fontSize: 10,
    fontWeight: "bold",
  },
  recommendedItemContent: {
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  recommendedItemName: {
    fontSize: 14,
    fontWeight: "600",
    color: themeColors.textDark,
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  recommendedItemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: themeColors.primary,
    marginRight: 6,
  },
  oldPrice: {
    fontSize: 12,
    color: themeColors.textMedium,
    textDecorationLine: "line-through",
  },
  storeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  storeText: {
    fontSize: 11,
    color: themeColors.textMedium,
    marginLeft: 4,
  },
  nutritionContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  nutritionText: {
    fontSize: 11,
    color: themeColors.textMedium,
    marginLeft: 4,
  },
  addButton: {
    position: "absolute",
    right: 12,
    bottom: 12,
    backgroundColor: themeColors.primary,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  priceComparisonCard: {
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
  },
  priceComparisonHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  priceComparisonItemName: {
    fontSize: 16,
    fontWeight: "bold",
    color: themeColors.textDark,
  },
  bestPriceTag: {
    backgroundColor: themeColors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  bestPriceText: {
    fontSize: 12,
    color: themeColors.primary,
    fontWeight: "bold",
  },
  priceComparisonDetails: {
    flexDirection: "row",
    marginBottom: 16,
  },
  bestStoreContainer: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: themeColors.border,
    paddingRight: 12,
  },
  bestStorePrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: themeColors.primary,
    marginBottom: 2,
  },
  bestStoreName: {
    fontSize: 14,
    color: themeColors.textDark,
  },
  otherPricesContainer: {
    flex: 2,
    paddingLeft: 12,
  },
  otherPriceItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  otherStoreName: {
    fontSize: 14,
    color: themeColors.textDark,
  },
  otherStorePrice: {
    fontSize: 14,
    color: themeColors.textDark,
    fontWeight: "500",
  },
  addToListButton: {
    backgroundColor: themeColors.secondary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 8,
  },
  addToListIcon: {
    marginRight: 6,
  },
  addToListText: {
    color: themeColors.textLight,
    fontWeight: "600",
    fontSize: 14,
  },
  nutritionScrollContent: {
    paddingBottom: 8,
    paddingRight: 20,
  },
  nutritionCard: {
    width: 140,
    backgroundColor: themeColors.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    elevation: 2,
  },
  nutritionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  nutritionCardTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: themeColors.textDark,
    marginBottom: 4,
  },
  nutritionCardDescription: {
    fontSize: 12,
    color: themeColors.textMedium,
  },
  shoppingListCard: {
    borderRadius: 16,
    elevation: 2,
  },
  shoppingListItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: themeColors.border,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: themeColors.textMedium,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  shoppingListItemText: {
    fontSize: 16,
    color: themeColors.textDark,
  },
  shoppingListItemChecked: {
    textDecorationLine: "line-through",
    color: themeColors.textMedium,
  },
  viewFullListButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  viewFullListText: {
    fontSize: 14,
    color: themeColors.secondary,
    fontWeight: "600",
    marginRight: 4,
  },
})
