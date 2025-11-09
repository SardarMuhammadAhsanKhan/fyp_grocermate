"use client"

import { useState, useEffect, useRef } from "react"
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Animated,
  Dimensions,
  Image,
} from "react-native"
import { Text, Card, ActivityIndicator } from "react-native-paper"
import { SafeAreaView } from "react-native-safe-area-context"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"

const { width } = Dimensions.get("window")

// Mock data for stores
const stores = [
  { id: 1, name: "Walmart", logo: "https://logo.clearbit.com/walmart.com" },
  { id: 2, name: "Target", logo: "https://logo.clearbit.com/target.com" },
  { id: 3, name: "Kroger", logo: "https://logo.clearbit.com/kroger.com" },
  { id: 4, name: "Costco", logo: "https://logo.clearbit.com/costco.com" },
]

// Mock data for products
const mockProducts = [
  {
    id: 1,
    name: "Organic Bananas",
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=200",
    category: "Produce",
    prices: [
      { storeId: 1, price: 0.59 },
      { storeId: 2, price: 0.69 },
      { storeId: 3, price: 0.55 },
      { storeId: 4, price: 0.49 },
    ],
  },
  {
    id: 2,
    name: "Whole Milk",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200",
    category: "Dairy",
    prices: [
      { storeId: 1, price: 3.49 },
      { storeId: 2, price: 3.29 },
      { storeId: 3, price: 3.19 },
      { storeId: 4, price: 2.99 },
    ],
  },
  {
    id: 3,
    name: "Sliced Bread",
    image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=200",
    category: "Bakery",
    prices: [
      { storeId: 1, price: 2.49 },
      { storeId: 2, price: 2.79 },
      { storeId: 3, price: 2.29 },
      { storeId: 4, price: 1.99 },
    ],
  },
  {
    id: 4,
    name: "Chicken Breast",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200",
    category: "Meat",
    prices: [
      { storeId: 1, price: 5.99 },
      { storeId: 2, price: 6.49 },
      { storeId: 3, price: 5.79 },
      { storeId: 4, price: 4.99 },
    ],
  },
  {
    id: 5,
    name: "Avocados",
    image: "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?w=200",
    category: "Produce",
    prices: [
      { storeId: 1, price: 1.29 },
      { storeId: 2, price: 1.49 },
      { storeId: 3, price: 1.19 },
      { storeId: 4, price: 0.99 },
    ],
  },
]

// Categories derived from products
const categories = ["All", ...new Set(mockProducts.map((p) => p.category))]

// Custom theme
const customTheme = {
  colors: {
    primary: "#10B981", // Green
    secondary: "#3B82F6", // Blue
    background: "#F9FAFB",
    surface: "#FFFFFF",
    text: "#1F2937",
    placeholder: "#9CA3AF",
    backdrop: "rgba(0, 0, 0, 0.5)",
    disabled: "#E5E7EB",
    accent: "#0EA5E9", // Light blue
    error: "#EF4444",
    success: "#10B981",
    warning: "#F59E0B",
    info: "#3B82F6",
  },
}

export default function PriceComparisonScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [products, setProducts] = useState(mockProducts)
  const [filteredProducts, setFilteredProducts] = useState(mockProducts)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [loading, setLoading] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState("price")
  const [selectedStores, setSelectedStores] = useState(stores.map((s) => s.id))

  // useRef for animation
  const filterAnimation = useRef(new Animated.Value(0)).current

  // filter panel animation
  useEffect(() => {
    Animated.timing(filterAnimation, {
      toValue: showFilters ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start()
  }, [showFilters, filterAnimation])

  // filtering & sorting products
  useEffect(() => {
    setLoading(true)

    // Simulate network delay
    setTimeout(() => {
      let filtered = products

      if (searchQuery) {
        filtered = filtered.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      }

      if (selectedCategory !== "All") {
        filtered = filtered.filter((p) => p.category === selectedCategory)
      }

      filtered = filtered.filter((p) => p.prices.some((pr) => selectedStores.includes(pr.storeId)))

      if (sortBy === "price") {
        filtered.sort((a, b) => {
          const aMin = Math.min(...a.prices.filter((pr) => selectedStores.includes(pr.storeId)).map((pr) => pr.price))
          const bMin = Math.min(...b.prices.filter((pr) => selectedStores.includes(pr.storeId)).map((pr) => pr.price))
          return aMin - bMin
        })
      } else if (sortBy === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name))
      } else if (sortBy === "savings") {
        filtered.sort((a, b) => {
          const aPrices = a.prices.filter((pr) => selectedStores.includes(pr.storeId)).map((pr) => pr.price)
          const bPrices = b.prices.filter((pr) => selectedStores.includes(pr.storeId)).map((pr) => pr.price)
          const aSav = Math.max(...aPrices) - Math.min(...aPrices)
          const bSav = Math.max(...bPrices) - Math.min(...bPrices)
          return bSav - aSav
        })
      }

      setFilteredProducts(filtered)
      setLoading(false)
    }, 300)
  }, [searchQuery, selectedCategory, products, sortBy, selectedStores])

  const toggleStoreSelection = (storeId) => {
    if (selectedStores.includes(storeId)) {
      if (selectedStores.length > 1) {
        setSelectedStores(selectedStores.filter((id) => id !== storeId))
      }
    } else {
      setSelectedStores([...selectedStores, storeId])
    }
  }

  const getBestPrice = (prices) => {
    const filteredPrices = prices.filter((p) => selectedStores.includes(p.storeId))
    return Math.min(...filteredPrices.map((p) => p.price))
  }

  const getBestStore = (prices) => {
    const filteredPrices = prices.filter((p) => selectedStores.includes(p.storeId))
    const minPrice = Math.min(...filteredPrices.map((p) => p.price))
    const bestStore = filteredPrices.find((p) => p.price === minPrice)
    return stores.find((s) => s.id === bestStore.storeId)
  }

  const getSavings = (prices) => {
    const filteredPrices = prices.filter((p) => selectedStores.includes(p.storeId))
    if (filteredPrices.length <= 1) return 0
    const priceValues = filteredPrices.map((p) => p.price)
    return Math.max(...priceValues) - Math.min(...priceValues)
  }

  const renderProductItem = ({ item }) => {
    const bestPrice = getBestPrice(item.prices)
    const bestStore = getBestStore(item.prices)
    const savings = getSavings(item.prices)

    return (
      <Card style={styles.productCard} elevation={2}>
        <View style={styles.productContent}>
          <Image source={{ uri: item.image }} style={styles.productImage} />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{item.name}</Text>
            <View style={styles.priceContainer}>
              <Text style={styles.bestPrice}>${bestPrice.toFixed(2)}</Text>
              <View style={styles.storeBadge}>
                <Image source={{ uri: bestStore.logo }} style={styles.storeLogo} />
                <Text style={styles.storeName}>{bestStore.name}</Text>
              </View>
            </View>
            {savings > 0 && (
              <View style={styles.savingsContainer}>
                <MaterialCommunityIcons name="tag-outline" size={14} color={customTheme.colors.success} />
                <Text style={styles.savingsText}>Save ${savings.toFixed(2)}</Text>
              </View>
            )}
          </View>
          <TouchableOpacity style={styles.compareButton}>
            <MaterialCommunityIcons name="compare" size={22} color={customTheme.colors.secondary} />
          </TouchableOpacity>
        </View>
        <View style={styles.storeList}>
          {item.prices
            .filter((p) => selectedStores.includes(p.storeId))
            .map((price) => {
              const store = stores.find((s) => s.id === price.storeId)
              const isBest = price.price === bestPrice
              return (
                <View key={price.storeId} style={[styles.storeItem, isBest && styles.bestStoreItem]}>
                  <Image source={{ uri: store.logo }} style={styles.storeItemLogo} />
                  <Text style={[styles.storeItemPrice, isBest && styles.bestStoreItemPrice]}>
                    ${price.price.toFixed(2)}
                  </Text>
                </View>
              )
            })}
        </View>
      </Card>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[customTheme.colors.primary, customTheme.colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Price Compare</Text>
          <TouchableOpacity onPress={() => setShowFilters(!showFilters)}>
            <MaterialCommunityIcons name={showFilters ? "filter-off" : "filter"} size={24} color="white" />
          </TouchableOpacity>
        </View>
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color={customTheme.colors.placeholder} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={customTheme.colors.placeholder}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <MaterialCommunityIcons name="close-circle" size={16} color={customTheme.colors.placeholder} />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
        style={styles.categoriesScrollView}
        scrollEventThrottle={16}
        persistentScrollbar={false}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            onPress={() => setSelectedCategory(category)}
            style={[styles.categoryButton, selectedCategory === category && styles.selectedCategoryButton]}
            activeOpacity={0.7}
          >
            <Text style={[styles.categoryText, selectedCategory === category && styles.selectedCategoryText]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Animated.View
        style={[
          styles.filterPanel,
          {
            maxHeight: filterAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 300],
            }),
            opacity: filterAnimation,
          },
        ]}
      >
        {showFilters && (
          <View style={styles.filterContent}>
            <Text style={styles.filterTitle}>Sort By</Text>
            <View style={styles.sortOptions}>
              <TouchableOpacity
                style={[styles.sortButton, sortBy === "price" && styles.selectedSortButton]}
                onPress={() => setSortBy("price")}
              >
                <MaterialCommunityIcons
                  name="cash"
                  size={16}
                  color={sortBy === "price" ? "white" : customTheme.colors.text}
                />
                <Text style={[styles.sortText, sortBy === "price" && styles.selectedSortText]}>Best Price</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.sortButton, sortBy === "savings" && styles.selectedSortButton]}
                onPress={() => setSortBy("savings")}
              >
                <MaterialCommunityIcons
                  name="tag"
                  size={16}
                  color={sortBy === "savings" ? "white" : customTheme.colors.text}
                />
                <Text style={[styles.sortText, sortBy === "savings" && styles.selectedSortText]}>Biggest Savings</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.sortButton, sortBy === "name" && styles.selectedSortButton]}
                onPress={() => setSortBy("name")}
              >
                <MaterialCommunityIcons
                  name="sort-alphabetical-ascending"
                  size={16}
                  color={sortBy === "name" ? "white" : customTheme.colors.text}
                />
                <Text style={[styles.sortText, sortBy === "name" && styles.selectedSortText]}>Name</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.filterTitle}>Stores</Text>
            <View style={styles.storesContainer}>
              {stores.map((store) => (
                <TouchableOpacity
                  key={store.id}
                  style={[styles.storeButton, selectedStores.includes(store.id) && styles.selectedStoreButton]}
                  onPress={() => toggleStoreSelection(store.id)}
                >
                  <Image source={{ uri: store.logo }} style={styles.storeButtonLogo} />
                  <Text
                    style={[
                      styles.storeButtonText,
                      selectedStores.includes(store.id) && styles.selectedStoreButtonText,
                    ]}
                  >
                    {store.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </Animated.View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={customTheme.colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.productList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="basket-off" size={64} color={customTheme.colors.placeholder} />
              <Text style={styles.emptyText}>No products found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: "#1F2937",
  },
  categoriesScrollView: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    position: "relative",
    zIndex: 10,
  },
  categoriesContainer: {
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedCategoryButton: {
    backgroundColor: customTheme.colors.primary,
    borderColor: customTheme.colors.primary,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4B5563",
    textAlign: "center",
  },
  filterPanel: {
    backgroundColor: "white",
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 8,
    overflow: "hidden",
  },
  filterContent: {
    padding: 16,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: "#1F2937",
  },
  sortOptions: {
    flexDirection: "row",
    marginBottom: 16,
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    backgroundColor: "#F3F4F6",
  },
  selectedSortButton: {
    backgroundColor: customTheme.colors.primary,
  },
  sortText: {
    marginLeft: 4,
    fontSize: 14,
    color: "#4B5563",
  },
  selectedSortText: {
    color: "white",
  },
  storesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  storeButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: "#F3F4F6",
  },
  selectedStoreButton: {
    backgroundColor: customTheme.colors.secondary,
  },
  storeButtonLogo: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  storeButtonText: {
    marginLeft: 6,
    fontSize: 14,
    color: "#4B5563",
  },
  selectedStoreButtonText: {
    color: "white",
  },
  productList: {
    padding: 16,
  },
  productCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  productContent: {
    flexDirection: "row",
    padding: 12,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "space-between",
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  bestPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: customTheme.colors.primary,
    marginRight: 8,
  },
  storeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  storeLogo: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  storeName: {
    fontSize: 12,
    marginLeft: 4,
    color: "#4B5563",
  },
  savingsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  savingsText: {
    fontSize: 12,
    marginLeft: 4,
    color: customTheme.colors.success,
  },
  compareButton: {
    padding: 8,
  },
  storeList: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: "space-around",
  },
  storeItem: {
    alignItems: "center",
    padding: 8,
    borderRadius: 8,
  },
  bestStoreItem: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
  },
  storeItemLogo: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginBottom: 4,
  },
  storeItemPrice: {
    fontSize: 12,
    fontWeight: "500",
    color: "#4B5563",
  },
  bestStoreItemPrice: {
    color: customTheme.colors.primary,
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: "#9CA3AF",
  },
})
