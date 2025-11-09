"use client"

import { useState, useEffect, useRef } from "react"
import { View, StyleSheet, Image, TouchableOpacity, Dimensions, Animated, ScrollView, FlatList, Modal, TouchableWithoutFeedback } from "react-native"
import { Text, Card, ProgressBar, Chip, Button, useTheme, Surface, Menu, Divider, Searchbar, Provider as PaperProvider, DefaultTheme } from "react-native-paper"
import { SafeAreaView } from "react-native-safe-area-context"
import { MaterialCommunityIcons } from "react-native-vector-icons"
import { LinearGradient } from "expo-linear-gradient"

const { width, height } = Dimensions.get("window")

// Custom theme for React Native Paper
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#4f46e5',
    accent: '#f59e0b',
  },
}

// Mock nutritional data
const mockNutritionalData = {
  1: {
    name: "Organic Bananas",
    image: "https://via.placeholder.com/200/FFD700/000000?text=Bananas",
    category: "Fruits",
    healthScore: 85,
    calories: 105,
    servingSize: "1 medium (118g)",
    servingsPerContainer: 1,
    macros: {
      protein: { amount: 1.3, unit: "g", percentDailyValue: 3 },
      totalFat: { amount: 0.4, unit: "g", percentDailyValue: 1 },
      saturatedFat: { amount: 0.1, unit: "g", percentDailyValue: 1 },
      transFat: { amount: 0, unit: "g", percentDailyValue: 0 },
      cholesterol: { amount: 0, unit: "mg", percentDailyValue: 0 },
      sodium: { amount: 1, unit: "mg", percentDailyValue: 0 },
      totalCarbs: { amount: 27, unit: "g", percentDailyValue: 9 },
      dietaryFiber: { amount: 3.1, unit: "g", percentDailyValue: 11 },
      sugars: { amount: 14.4, unit: "g", percentDailyValue: 29 },
    },
    vitamins: [
      { name: "Potassium", amount: 422, unit: "mg", percentDailyValue: 9 },
      { name: "Vitamin C", amount: 10.3, unit: "mg", percentDailyValue: 11 },
      { name: "Vitamin B6", amount: 0.4, unit: "mg", percentDailyValue: 20 },
      { name: "Magnesium", amount: 31.9, unit: "mg", percentDailyValue: 8 },
    ],
    allergens: [],
    dietaryInfo: ["Vegan", "Gluten-Free", "Low Fat", "Cholesterol Free"],
    ingredients: ["Organic Bananas"],
    description:
      "Organic bananas are an excellent source of potassium, vitamin B6, and vitamin C. They're naturally sweet and provide a good source of dietary fiber.",
    benefits: [
      "Good source of potassium which supports heart health",
      "Contains vitamin B6 which helps brain development and function",
      "Provides energy through natural sugars",
      "Rich in antioxidants that support immune function",
    ],
  },
  2: {
    name: "Whole Milk",
    image: "https://via.placeholder.com/200/FFFFFF/000000?text=Milk",
    category: "Dairy",
    healthScore: 72,
    calories: 150,
    servingSize: "1 cup (240ml)",
    servingsPerContainer: 4,
    macros: {
      protein: { amount: 8, unit: "g", percentDailyValue: 16 },
      totalFat: { amount: 8, unit: "g", percentDailyValue: 10 },
      saturatedFat: { amount: 5, unit: "g", percentDailyValue: 25 },
      transFat: { amount: 0, unit: "g", percentDailyValue: 0 },
      cholesterol: { amount: 24, unit: "mg", percentDailyValue: 8 },
      sodium: { amount: 105, unit: "mg", percentDailyValue: 5 },
      totalCarbs: { amount: 12, unit: "g", percentDailyValue: 4 },
      dietaryFiber: { amount: 0, unit: "g", percentDailyValue: 0 },
      sugars: { amount: 12, unit: "g", percentDailyValue: 24 },
    },
    vitamins: [
      { name: "Calcium", amount: 276, unit: "mg", percentDailyValue: 28 },
      { name: "Vitamin D", amount: 2.9, unit: "mcg", percentDailyValue: 15 },
      { name: "Vitamin A", amount: 112, unit: "mcg", percentDailyValue: 12 },
      { name: "Phosphorus", amount: 205, unit: "mg", percentDailyValue: 16 },
    ],
    allergens: ["Milk"],
    dietaryInfo: ["Gluten-Free", "Vegetarian"],
    ingredients: ["Grade A Milk", "Vitamin D3"],
    description:
      "Whole milk provides essential nutrients like calcium, vitamin D, and protein. It's a complete food that supports bone health and muscle growth.",
    benefits: [
      "Excellent source of calcium for strong bones and teeth",
      "Contains vitamin D which helps calcium absorption",
      "Provides complete protein with all essential amino acids",
      "Contains vitamin A for eye health and immune function",
    ],
  },
  3: {
    name: "Cage-Free Large Eggs",
    image: "https://via.placeholder.com/200/F5F5DC/000000?text=Eggs",
    category: "Dairy",
    healthScore: 78,
    calories: 70,
    servingSize: "1 large egg (50g)",
    servingsPerContainer: 12,
    macros: {
      protein: { amount: 6, unit: "g", percentDailyValue: 12 },
      totalFat: { amount: 5, unit: "g", percentDailyValue: 6 },
      saturatedFat: { amount: 1.5, unit: "g", percentDailyValue: 8 },
      transFat: { amount: 0, unit: "g", percentDailyValue: 0 },
      cholesterol: { amount: 185, unit: "mg", percentDailyValue: 62 },
      sodium: { amount: 70, unit: "mg", percentDailyValue: 3 },
      totalCarbs: { amount: 0, unit: "g", percentDailyValue: 0 },
      dietaryFiber: { amount: 0, unit: "g", percentDailyValue: 0 },
      sugars: { amount: 0, unit: "g", percentDailyValue: 0 },
    },
    vitamins: [
      { name: "Vitamin D", amount: 1, unit: "mcg", percentDailyValue: 5 },
      { name: "Vitamin B12", amount: 0.6, unit: "mcg", percentDailyValue: 25 },
      { name: "Vitamin A", amount: 80, unit: "mcg", percentDailyValue: 9 },
      { name: "Iron", amount: 0.9, unit: "mg", percentDailyValue: 5 },
    ],
    allergens: ["Eggs"],
    dietaryInfo: ["Gluten-Free", "Low Carb", "Vegetarian"],
    ingredients: ["Cage-Free Eggs"],
    description:
      "Cage-free eggs are an excellent source of high-quality protein and essential nutrients. They contain all nine essential amino acids in the right ratios.",
    benefits: [
      "High-quality complete protein source",
      "Contains choline which is important for brain health",
      "Source of lutein and zeaxanthin for eye health",
      "Provides vitamin B12 which supports nerve function and energy production",
    ],
  },
  4: {
    name: "Whole Wheat Bread",
    image: "https://via.placeholder.com/200/D2691E/FFFFFF?text=Bread",
    category: "Bakery",
    healthScore: 68,
    calories: 80,
    servingSize: "1 slice (28g)",
    servingsPerContainer: 20,
    macros: {
      protein: { amount: 4, unit: "g", percentDailyValue: 8 },
      totalFat: { amount: 1, unit: "g", percentDailyValue: 1 },
      saturatedFat: { amount: 0.2, unit: "g", percentDailyValue: 1 },
      transFat: { amount: 0, unit: "g", percentDailyValue: 0 },
      cholesterol: { amount: 0, unit: "mg", percentDailyValue: 0 },
      sodium: { amount: 150, unit: "mg", percentDailyValue: 7 },
      totalCarbs: { amount: 15, unit: "g", percentDailyValue: 5 },
      dietaryFiber: { amount: 2, unit: "g", percentDailyValue: 7 },
      sugars: { amount: 2, unit: "g", percentDailyValue: 4 },
    },
    vitamins: [
      { name: "Iron", amount: 1.1, unit: "mg", percentDailyValue: 6 },
      { name: "Thiamin", amount: 0.1, unit: "mg", percentDailyValue: 8 },
      { name: "Folate", amount: 20, unit: "mcg", percentDailyValue: 5 },
      { name: "Magnesium", amount: 25, unit: "mg", percentDailyValue: 6 },
    ],
    allergens: ["Wheat", "Gluten"],
    dietaryInfo: ["Vegan", "Low Fat"],
    ingredients: ["Whole Wheat Flour", "Water", "Yeast", "Salt", "Sugar", "Vegetable Oil", "Vinegar"],
    description:
      "Whole wheat bread is made from flour that contains the entire grain kernel. It's higher in fiber, vitamins, and minerals than white bread.",
    benefits: [
      "Good source of dietary fiber which supports digestive health",
      "Contains B vitamins which help convert food into energy",
      "Provides complex carbohydrates for sustained energy",
      "Contains minerals like magnesium and iron",
    ],
  },
  5: {
    name: "Ground Beef 80/20",
    image: "https://via.placeholder.com/200/8B0000/FFFFFF?text=Beef",
    category: "Meat",
    healthScore: 60,
    calories: 250,
    servingSize: "4 oz (113g)",
    servingsPerContainer: 4,
    macros: {
      protein: { amount: 19, unit: "g", percentDailyValue: 38 },
      totalFat: { amount: 20, unit: "g", percentDailyValue: 26 },
      saturatedFat: { amount: 8, unit: "g", percentDailyValue: 40 },
      transFat: { amount: 1, unit: "g", percentDailyValue: 5 },
      cholesterol: { amount: 75, unit: "mg", percentDailyValue: 25 },
      sodium: { amount: 75, unit: "mg", percentDailyValue: 3 },
      totalCarbs: { amount: 0, unit: "g", percentDailyValue: 0 },
      dietaryFiber: { amount: 0, unit: "g", percentDailyValue: 0 },
      sugars: { amount: 0, unit: "g", percentDailyValue: 0 },
    },
    vitamins: [
      { name: "Iron", amount: 2.5, unit: "mg", percentDailyValue: 14 },
      { name: "Zinc", amount: 5.4, unit: "mg", percentDailyValue: 49 },
      { name: "Vitamin B12", amount: 2.3, unit: "mcg", percentDailyValue: 96 },
      { name: "Niacin", amount: 5.7, unit: "mg", percentDailyValue: 36 },
    ],
    allergens: [],
    dietaryInfo: ["Gluten-Free", "Low Carb"],
    ingredients: ["Ground Beef"],
    description:
      "80/20 ground beef contains 80% lean meat and 20% fat. It's a good source of high-quality protein, iron, zinc, and B vitamins.",
    benefits: [
      "Excellent source of complete protein",
      "Rich in iron which helps transport oxygen in the blood",
      "High in zinc which supports immune function",
      "Contains B vitamins that help with energy production",
    ],
  },
}

function NutritionalValueScreenContent({ route, navigation }) {
  const theme = useTheme()
  const { productId: initialProductId } = route?.params || { productId: "1" } // Default to first product if no ID provided
  const [productId, setProductId] = useState(initialProductId)
  const [product, setProduct] = useState(null)
  const [activeTab, setActiveTab] = useState("nutrition")
  const [showAllVitamins, setShowAllVitamins] = useState(false)
  const [showAllBenefits, setShowAllBenefits] = useState(false)
  const [productSelectorVisible, setProductSelectorVisible] = useState(false)
  const [categoryFilterVisible, setCategoryFilterVisible] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  
  // Animation values
  const scrollY = useRef(new Animated.Value(0)).current
  const headerHeight = scrollY.interpolate({
    inputRange: [0, 180],
    outputRange: [220, 120],
    extrapolate: "clamp",
  })
  
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 180],
    outputRange: [1, 0.95],
    extrapolate: "clamp",
  })
  
  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0],
    outputRange: [1.2, 1],
    extrapolate: "clamp",
  })
  
  // Tab indicator animation
  const tabIndicatorPosition = useRef(new Animated.Value(0)).current
  
  // Process data for product selection
  const allProducts = Object.entries(mockNutritionalData).map(([id, data]) => ({
    id,
    name: data.name,
    category: data.category,
    image: data.image,
    healthScore: data.healthScore,
    calories: data.calories,
  }))
  
  // Get unique categories
  const categories = ["All", ...new Set(allProducts.map(item => item.category))]
  
  // Filter products by category and search query
  const filteredProducts = allProducts.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  useEffect(() => {
    // Animate tab indicator
    let position = 0
    if (activeTab === "ingredients") position = 1
    if (activeTab === "benefits") position = 2
    
    Animated.spring(tabIndicatorPosition, {
      toValue: position,
      useNativeDriver: true,
      friction: 8,
      tension: 50,
    }).start()
    
    // Fetch product data
    setProduct(mockNutritionalData[productId])
  }, [productId, activeTab])

  if (!product) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading nutritional information...</Text>
      </View>
    )
  }

  const getHealthScoreColor = (score) => {
    if (score >= 80) return "#10b981" // Green for excellent
    if (score >= 60) return "#f59e0b" // Amber for good
    return "#ef4444" // Red for poor
  }

  const getHealthScoreText = (score) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    return "Fair"
  }

  const renderMacroNutrient = (name, data) => {
    // Determine color based on nutrient type
    const getColor = () => {
      if (name === "Protein") return "#10b981"
      if (name.includes("Fat") || name === "Cholesterol" || name === "Sodium") return "#ef4444"
      if (name.includes("Fiber")) return "#8b5cf6"
      return "#3b82f6"
    }
    
    return (
      <Surface style={styles.macroItem} elevation={0}>
        <View style={styles.macroHeader}>
          <Text style={styles.macroName}>{name}</Text>
          <Text style={styles.macroValue}>
            {data.amount}
            {data.unit}
          </Text>
        </View>
        <View style={styles.macroProgressContainer}>
          <View style={styles.progressBackground}>
            <Animated.View 
              style={[
                styles.progressFill, 
                { 
                  width: `${Math.min(data.percentDailyValue, 100)}%`,
                  backgroundColor: getColor(),
                }
              ]} 
            />
          </View>
          <View style={[styles.dvBadge, { backgroundColor: `${getColor()}20` }]}>
            <Text style={[styles.dvBadgeText, { color: getColor() }]}>
              {data.percentDailyValue}% DV
            </Text>
          </View>
        </View>
      </Surface>
    )
  }

  const renderVitaminMineral = (item, index) => {
    const isHighValue = item.percentDailyValue >= 20
    const color = isHighValue ? "#10b981" : "#3b82f6"
    
    return (
      <Surface key={index} style={styles.vitaminItem} elevation={0}>
        <View style={styles.vitaminNameContainer}>
          <View style={[styles.vitaminDot, { backgroundColor: color }]} />
          <Text style={styles.vitaminName}>{item.name}</Text>
        </View>
        <View style={styles.vitaminValueContainer}>
          <Text style={styles.vitaminAmount}>
            {item.amount}
            {item.unit}
          </Text>
          <View style={[styles.vitaminPercentage, { backgroundColor: `${color}20` }]}>
            <Text style={[styles.vitaminPercentageText, { color }]}>
              {item.percentDailyValue}% DV
            </Text>
          </View>
        </View>
      </Surface>
    )
  }
  
  const renderProductItem = ({ item }) => (
    <TouchableOpacity 
      style={[
        styles.productItem, 
        productId === item.id && styles.selectedProductItem
      ]} 
      onPress={() => {
        setProductId(item.id)
        setProductSelectorVisible(false)
      }}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.image }} style={styles.productItemImage} />
      <View style={styles.productItemInfo}>
        <Text style={styles.productItemName}>{item.name}</Text>
        <View style={styles.productItemDetails}>
          <View style={styles.productItemCategory}>
            <MaterialCommunityIcons name="tag" size={14} color="#6b7280" />
            <Text style={styles.productItemCategoryText}>{item.category}</Text>
          </View>
          <View style={styles.productItemStats}>
            <View style={styles.productItemStat}>
              <MaterialCommunityIcons name="fire" size={14} color="#f59e0b" />
              <Text style={styles.productItemStatText}>{item.calories} cal</Text>
            </View>
            <View style={styles.productItemStat}>
              <MaterialCommunityIcons name="heart-pulse" size={14} color={getHealthScoreColor(item.healthScore)} />
              <Text style={[styles.productItemStatText, { color: getHealthScoreColor(item.healthScore) }]}>
                {item.healthScore}
              </Text>
            </View>
          </View>
        </View>
      </View>
      {productId === item.id && (
        <View style={styles.selectedProductIndicator}>
          <MaterialCommunityIcons name="check-circle" size={20} color="#4f46e5" />
        </View>
      )}
    </TouchableOpacity>
  )
  
  const renderCategoryItem = (category) => (
    <TouchableOpacity 
      key={category}
      style={[
        styles.categoryItem, 
        selectedCategory === category && styles.selectedCategoryItem
      ]} 
      onPress={() => {
        setSelectedCategory(category)
        setCategoryFilterVisible(false)
      }}
      activeOpacity={0.7}
    >
      <Text 
        style={[
          styles.categoryItemText, 
          selectedCategory === category && styles.selectedCategoryItemText
        ]}
      >
        {category}
      </Text>
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={styles.container}>
      {/* Backdrop for filter dropdown */}
      {categoryFilterVisible && (
        <TouchableWithoutFeedback onPress={() => setCategoryFilterVisible(false)}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>
      )}
      
      {/* Animated Header */}
      <Animated.View 
        style={[
          styles.header, 
          { 
            height: headerHeight,
            opacity: headerOpacity,
          }
        ]}
      >
        <LinearGradient
          colors={['#4f46e5', '#6366f1']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        />
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation?.goBack?.()}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Nutritional Facts</Text>
          <View style={styles.headerControls}>
            <TouchableOpacity 
              style={styles.headerControl}
              onPress={() => setProductSelectorVisible(true)}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons name="food-apple" size={18} color="#fff" />
              <Text style={styles.headerControlText}>Select Product</Text>
              <MaterialCommunityIcons name="chevron-down" size={18} color="#fff" />
            </TouchableOpacity>
            
            {/* Filter Button */}
            <View style={styles.filterContainer}>
              <TouchableOpacity 
                style={styles.headerControl}
                onPress={() => setCategoryFilterVisible(!categoryFilterVisible)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons name="filter-variant" size={18} color="#fff" />
                <Text style={styles.headerControlText}>
                  Filter {selectedCategory !== "All" ? `(${selectedCategory})` : ""}
                </Text>
                <MaterialCommunityIcons 
                  name={categoryFilterVisible ? "chevron-up" : "chevron-down"} 
                  size={18} 
                  color="#fff" 
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Animated.View>

      {/* Category Filter Dropdown - Positioned absolutely */}
      {categoryFilterVisible && (
        <View style={styles.categoryDropdown}>
          <Text style={styles.categoryDropdownTitle}>Filter by Category</Text>
          <ScrollView style={styles.categoryDropdownList}>
            {categories.map(category => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryDropdownItem,
                  selectedCategory === category && styles.categoryDropdownItemSelected
                ]}
                onPress={() => {
                  setSelectedCategory(category)
                  setCategoryFilterVisible(false)
                }}
              >
                <MaterialCommunityIcons 
                  name={selectedCategory === category ? "check-circle" : "circle-outline"} 
                  size={18} 
                  color={selectedCategory === category ? "#4f46e5" : "#6b7280"} 
                />
                <Text 
                  style={[
                    styles.categoryDropdownItemText,
                    selectedCategory === category && styles.categoryDropdownItemTextSelected
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Product Selector Modal */}
      <Modal
        visible={productSelectorVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setProductSelectorVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.productSelectorModal}>
            <View style={styles.productSelectorHeader}>
              <Text style={styles.productSelectorTitle}>Select a Product</Text>
              <TouchableOpacity 
                onPress={() => setProductSelectorVisible(false)}
                style={styles.closeButton}
              >
                <MaterialCommunityIcons name="close" size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>
            
            <Searchbar
              placeholder="Search products..."
              onChangeText={setSearchQuery}
              value={searchQuery}
              style={styles.searchBar}
              inputStyle={styles.searchBarInput}
              iconColor="#6b7280"
            />
            
            <View style={styles.categoryFilterContainer}>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryFilterScroll}
              >
                {categories.map(renderCategoryItem)}
              </ScrollView>
            </View>
            
            <Divider style={styles.divider} />
            
            <FlatList
              data={filteredProducts}
              renderItem={renderProductItem}
              keyExtractor={item => item.id}
              style={styles.productList}
              contentContainerStyle={styles.productListContent}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyListContainer}>
                  <MaterialCommunityIcons name="magnify-close" size={48} color="#d1d5db" />
                  <Text style={styles.emptyListText}>No products found</Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>

      {/* Main Content */}
      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* Product Overview Card */}
        <Surface style={styles.productOverview} elevation={2}>
          <Animated.Image 
            source={{ uri: product.image }} 
            style={[
              styles.productImage,
              { transform: [{ scale: imageScale }] }
            ]} 
          />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{product.name}</Text>
            <View style={styles.categoryChip}>
              <MaterialCommunityIcons name="tag" size={14} color="#4b5563" />
              <Text style={styles.categoryText}>{product.category}</Text>
            </View>
            <View style={styles.healthScoreContainer}>
              <View style={styles.healthScoreValueContainer}>
                <View style={[
                  styles.healthScoreCircle, 
                  { backgroundColor: getHealthScoreColor(product.healthScore) }
                ]}>
                  <Text style={styles.healthScoreValue}>{product.healthScore}</Text>
                </View>
                <View>
                  <Text style={styles.healthScoreLabel}>Health Score</Text>
                  <Text style={[
                    styles.healthScoreText, 
                    { color: getHealthScoreColor(product.healthScore) }
                  ]}>
                    {getHealthScoreText(product.healthScore)}
                  </Text>
                </View>
              </View>
              <View style={styles.calorieBox}>
                <Text style={styles.calorieValue}>{product.calories}</Text>
                <Text style={styles.calorieLabel}>calories</Text>
              </View>
            </View>
          </View>
        </Surface>

        {/* Tab Navigation */}
       <Surface style={styles.tabContainer} elevation={2}>
  <View style={styles.tabsWrapper}>
    <TouchableOpacity
      style={styles.tab}
      onPress={() => setActiveTab("nutrition")}
      activeOpacity={0.7}
    >
      <MaterialCommunityIcons
        name="nutrition"
        size={18}
        color={activeTab === "nutrition" ? "#4f46e5" : "#6b7280"}
      />
      <Text
        style={[
          styles.tabText,
          activeTab === "nutrition" && styles.activeTabText
        ]}
      >
        Nutrition
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.tab}
      onPress={() => setActiveTab("ingredients")}
      activeOpacity={0.7}
    >
      <MaterialCommunityIcons
        name="food-variant"
        size={18}
        color={activeTab === "ingredients" ? "#4f46e5" : "#6b7280"}
      />
      <Text
        style={[
          styles.tabText,
          activeTab === "ingredients" && styles.activeTabText
        ]}
      >
        Ingredients
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.tab}
      onPress={() => setActiveTab("benefits")}
      activeOpacity={0.7}
    >
      <MaterialCommunityIcons
        name="heart-pulse"
        size={18}
        color={activeTab === "benefits" ? "#4f46e5" : "#6b7280"}
      />
      <Text
        style={[
          styles.tabText,
          activeTab === "benefits" && styles.activeTabText
        ]}
      >
        Benefits
      </Text>
    </TouchableOpacity>

    {/* Animated Tab Indicator */}
    <Animated.View
      style={[
        styles.tabIndicator,
        {
          transform: [
            {
              translateX: tabIndicatorPosition.interpolate({
                inputRange: [0, 1, 2],
                outputRange: [0, width / 3, (width / 3) * 2],
              }),
            },
          ],
        },
      ]}
    />
  </View>
</Surface>


        {/* Tab Content */}
        <View style={styles.tabContent}>
          {/* Nutrition Facts Tab */}
          {activeTab === "nutrition" && (
            <Surface style={styles.contentCard} elevation={1}>
              <View style={styles.nutritionHeader}>
                <View style={styles.nutritionTitleContainer}>
                  <MaterialCommunityIcons name="nutrition" size={22} color="#4f46e5" />
                  <Text style={styles.nutritionTitle}>Nutrition Facts</Text>
                </View>
                <Text style={styles.servingSize}>Serving size: {product.servingSize}</Text>
                <View style={styles.servingsContainer}>
                  <Text style={styles.servingsText}>
                    Servings per container: {product.servingsPerContainer}
                  </Text>
                </View>
              </View>

              <View style={styles.calorieContainer}>
                <Text style={styles.calorieMainLabel}>Calories</Text>
                <Text style={styles.calorieMainValue}>{product.calories}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.macronutrients}>
                <Text style={styles.sectionTitle}>Daily Values</Text>
                {renderMacroNutrient("Total Fat", product.macros.totalFat)}
                {renderMacroNutrient("Saturated Fat", product.macros.saturatedFat)}
                {renderMacroNutrient("Trans Fat", product.macros.transFat)}
                {renderMacroNutrient("Cholesterol", product.macros.cholesterol)}
                {renderMacroNutrient("Sodium", product.macros.sodium)}
                {renderMacroNutrient("Total Carbs", product.macros.totalCarbs)}
                {renderMacroNutrient("Dietary Fiber", product.macros.dietaryFiber)}
                {renderMacroNutrient("Sugars", product.macros.sugars)}
                {renderMacroNutrient("Protein", product.macros.protein)}
              </View>

              <View style={styles.divider} />

              <View style={styles.vitaminsSection}>
                <Text style={styles.sectionTitle}>Vitamins & Minerals</Text>
                <View style={styles.vitaminsContainer}>
                  {(showAllVitamins ? product.vitamins : product.vitamins.slice(0, 2)).map(renderVitaminMineral)}
                </View>

                {product.vitamins.length > 2 && (
                  <TouchableOpacity 
                    style={styles.showMoreButton} 
                    onPress={() => setShowAllVitamins(!showAllVitamins)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.showMoreText}>
                      {showAllVitamins ? "Show Less" : "Show All Vitamins & Minerals"}
                    </Text>
                    <MaterialCommunityIcons 
                      name={showAllVitamins ? "chevron-up" : "chevron-down"} 
                      size={18} 
                      color="#4f46e5" 
                    />
                  </TouchableOpacity>
                )}
              </View>

              {product.allergens.length > 0 && (
                <View style={styles.allergensContainer}>
                  <View style={styles.allergenHeader}>
                    <MaterialCommunityIcons name="alert-circle" size={20} color="#ef4444" />
                    <Text style={styles.allergenTitle}>Allergens</Text>
                  </View>
                  <View style={styles.allergenChips}>
                    {product.allergens.map((allergen, index) => (
                      <Chip 
                        key={index} 
                        style={styles.allergenChip} 
                        textStyle={styles.allergenChipText}
                        icon="alert"
                      >
                        {allergen}
                      </Chip>
                    ))}
                  </View>
                </View>
              )}

              <View style={styles.dietaryContainer}>
                <Text style={styles.sectionTitle}>Dietary Information</Text>
                <View style={styles.dietaryChips}>
                  {product.dietaryInfo.map((info, index) => (
                    <View key={index} style={styles.dietaryChip}>
                      <MaterialCommunityIcons name="check-circle" size={16} color="#10b981" />
                      <Text style={styles.dietaryText}>{info}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </Surface>
          )}

          {/* Ingredients Tab */}
          {activeTab === "ingredients" && (
            <Surface style={styles.contentCard} elevation={1}>
              <View style={styles.ingredientsHeader}>
                <MaterialCommunityIcons name="food-variant" size={22} color="#4f46e5" />
                <Text style={styles.ingredientsTitle}>Ingredients</Text>
              </View>
              
              <View style={styles.ingredientsListContainer}>
                {product.ingredients.map((ingredient, index) => (
                  <View key={index} style={styles.ingredientItem}>
                    <View style={styles.ingredientDot} />
                    <Text style={styles.ingredientText}>{ingredient}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.divider} />

              <View style={styles.descriptionContainer}>
                <Text style={styles.descriptionTitle}>About this Product</Text>
                <Text style={styles.descriptionText}>{product.description}</Text>
              </View>
              
              <View style={styles.servingInfoContainer}>
                <View style={styles.servingInfoItem}>
                  <MaterialCommunityIcons name="scale" size={20} color="#6b7280" />
                  <View>
                    <Text style={styles.servingInfoLabel}>Serving Size</Text>
                    <Text style={styles.servingInfoValue}>{product.servingSize}</Text>
                  </View>
                </View>
                
                <View style={styles.servingInfoItem}>
                  <MaterialCommunityIcons name="package-variant" size={20} color="#6b7280" />
                  <View>
                    <Text style={styles.servingInfoLabel}>Servings Per Container</Text>
                    <Text style={styles.servingInfoValue}>{product.servingsPerContainer}</Text>
                  </View>
                </View>
              </View>
            </Surface>
          )}

          {/* Benefits Tab */}
          {activeTab === "benefits" && (
            <Surface style={styles.contentCard} elevation={1}>
              <View style={styles.benefitsHeader}>
                <MaterialCommunityIcons name="heart-pulse" size={22} color="#4f46e5" />
                <Text style={styles.benefitsTitle}>Health Benefits</Text>
              </View>
              
              <View style={styles.benefitsList}>
                {(showAllBenefits ? product.benefits : product.benefits.slice(0, 3)).map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <View style={styles.benefitIcon}>
                      <MaterialCommunityIcons name="heart" size={18} color="#10b981" />
                    </View>
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>

              {product.benefits.length > 3 && (
                <TouchableOpacity 
                  style={styles.showMoreButton} 
                  onPress={() => setShowAllBenefits(!showAllBenefits)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.showMoreText}>
                    {showAllBenefits ? "Show Less" : "Show All Benefits"}
                  </Text>
                  <MaterialCommunityIcons 
                    name={showAllBenefits ? "chevron-up" : "chevron-down"} 
                    size={18} 
                    color="#4f46e5" 
                  />
                </TouchableOpacity>
              )}
              
              <View style={styles.healthScoreSummary}>
                <View style={styles.healthScoreCard}>
                  <View 
                    style={[
                      styles.healthScoreCircleLarge, 
                      { backgroundColor: getHealthScoreColor(product.healthScore) }
                    ]}
                  >
                    <Text style={styles.healthScoreValueLarge}>{product.healthScore}</Text>
                  </View>
                  <Text style={styles.healthScoreSummaryLabel}>Health Score</Text>
                  <Text 
                    style={[
                      styles.healthScoreSummaryText, 
                      { color: getHealthScoreColor(product.healthScore) }
                    ]}
                  >
                    {getHealthScoreText(product.healthScore)}
                  </Text>
                </View>
                
                <View style={styles.nutritionSummary}>
                  <View style={styles.nutritionSummaryItem}>
                    <Text style={styles.nutritionSummaryValue}>{product.calories}</Text>
                    <Text style={styles.nutritionSummaryLabel}>Calories</Text>
                  </View>
                  <View style={styles.nutritionSummaryItem}>
                    <Text style={styles.nutritionSummaryValue}>
                      {product.macros.protein.amount}{product.macros.protein.unit}
                    </Text>
                    <Text style={styles.nutritionSummaryLabel}>Protein</Text>
                  </View>
                  <View style={styles.nutritionSummaryItem}>
                    <Text style={styles.nutritionSummaryValue}>
                      {product.macros.totalCarbs.amount}{product.macros.totalCarbs.unit}
                    </Text>
                    <Text style={styles.nutritionSummaryLabel}>Carbs</Text>
                  </View>
                  <View style={styles.nutritionSummaryItem}>
                    <Text style={styles.nutritionSummaryValue}>
                      {product.macros.totalFat.amount}{product.macros.totalFat.unit}
                    </Text>
                    <Text style={styles.nutritionSummaryLabel}>Fat</Text>
                  </View>
                </View>
              </View>

              <View style={styles.infoNote}>
                <MaterialCommunityIcons name="information" size={18} color="#6b7280" />
                <Text style={styles.infoNoteText}>
                  This information is for educational purposes only and is not intended as a substitute for medical
                  advice.
                </Text>
              </View>
            </Surface>
          )}
        </View>
      </Animated.ScrollView>

      {/* Action Buttons */}
      <Surface style={styles.actionButtons} elevation={8}>
        <Button
          mode="contained"
          icon={({ size, color }) => (
            <MaterialCommunityIcons name="cart-plus" size={size} color={color} />
          )}
          onPress={() => {}}
          style={styles.addToCartButton}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
        >
          Add to Shopping List
        </Button>
        
        <Button
          mode="outlined"
          icon={({ size, color }) => (
            <MaterialCommunityIcons name="share-variant" size={size} color={color} />
          )}
          onPress={() => {}}
          style={styles.shareButton}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
        >
          Share
        </Button>
      </Surface>
    </SafeAreaView>
  )
}

// Wrap the component with PaperProvider
export default function NutritionalValueScreen(props) {
  return (
    <PaperProvider theme={theme}>
      <NutritionalValueScreenContent {...props} />
    </PaperProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    zIndex: 50,
  },
  header: {
    paddingTop: 20,
    paddingHorizontal: 20,
    justifyContent: "flex-end",
    paddingBottom: 20,
    zIndex: 10,
    overflow: 'hidden',
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 12,
  },
  headerControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
  },
  headerControlText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginHorizontal: 6,
  },
  filterContainer: {
    position: 'relative',
  },
  categoryDropdown: {
    position: 'absolute',
    top: 180, // Position below the header
    right: 20,
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    zIndex: 100,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  categoryDropdownTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  categoryDropdownList: {
    maxHeight: 200,
  },
  categoryDropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  categoryDropdownItemSelected: {
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    borderRadius: 8,
  },
  categoryDropdownItemText: {
    fontSize: 14,
    color: '#4b5563',
    marginLeft: 8,
  },
  categoryDropdownItemTextSelected: {
    color: '#4f46e5',
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f7fa",
  },
  loadingText: {
    fontSize: 16,
    color: "#6b7280",
  },
  scrollView: {
    flex: 1,
    zIndex: 1,
  },
  scrollViewContent: {
    paddingBottom: 100, // Space for action buttons
  },
  productOverview: {
    backgroundColor: "#fff",
    borderRadius: 20,
    margin: 16,
    marginTop: -40,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  productInfo: {
    padding: 16,
  },
  productName: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1f2937",
  },
  categoryChip: {
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    alignSelf: "flex-start",
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 14,
    color: "#4b5563",
    fontWeight: "500",
    marginLeft: 4,
  },
  healthScoreContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  healthScoreValueContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  healthScoreCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  healthScoreValue: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  healthScoreLabel: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 2,
  },
  healthScoreText: {
    fontSize: 16,
    fontWeight: "600",
  },
  calorieBox: {
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
  },
  calorieValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
  },
  calorieLabel: {
    fontSize: 12,
    color: "#6b7280",
  },
  tabContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  tabsWrapper: {
    flexDirection: "row",
    position: 'relative',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "center",
    flexDirection: 'row',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#6b7280",
    marginLeft: 6,
  },
  activeTabText: {
    color: "#4f46e5",
    fontWeight: "600",
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    width: width / 3,
    backgroundColor: "#4f46e5",
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  tabContent: {
    paddingHorizontal: 16,
  },
  contentCard: {
    borderRadius: 16,
    marginBottom: 16,
    padding: 20,
    backgroundColor: '#fff',
  },
  nutritionHeader: {
    marginBottom: 20,
  },
  nutritionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  nutritionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 8,
    color: "#1f2937",
  },
  servingSize: {
    fontSize: 15,
    color: "#6b7280",
    marginBottom: 8,
  },
  servingsContainer: {
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  servingsText: {
    fontSize: 13,
    color: "#4b5563",
  },
  calorieContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    backgroundColor: "#f9fafb",
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  calorieMainLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
  },
  calorieMainValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4f46e5",
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    color: "#1f2937",
  },
  macronutrients: {
    marginBottom: 16,
  },
  macroItem: {
    marginBottom: 16,
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 12,
  },
  macroHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  macroName: {
    fontSize: 15,
    color: "#4b5563",
    fontWeight: "500",
  },
  macroValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1f2937",
  },
  macroProgressContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  progressBackground: {
    flex: 1,
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    marginRight: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  dvBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dvBadgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  vitaminsSection: {
    marginBottom: 20,
  },
  vitaminsContainer: {
    marginBottom: 12,
  },
  vitaminItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 12,
  },
  vitaminNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vitaminDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  vitaminName: {
    fontSize: 15,
    color: "#4b5563",
    fontWeight: "500",
  },
  vitaminValueContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  vitaminAmount: {
    fontSize: 15,
    marginRight: 8,
    color: "#1f2937",
    fontWeight: "500",
  },
  vitaminPercentage: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  vitaminPercentageText: {
    fontSize: 12,
    fontWeight: "600",
  },
  showMoreButton: {
    alignSelf: "center",
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  showMoreText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#4f46e5",
    marginRight: 4,
  },
  allergensContainer: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  allergenHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  allergenTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ef4444",
    marginLeft: 8,
  },
  allergenChips: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  allergenChip: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    marginRight: 8,
    marginBottom: 8,
  },
  allergenChipText: {
    color: "#ef4444",
  },
  dietaryContainer: {
    marginTop: 8,
  },
  dietaryChips: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dietaryChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  dietaryText: {
    fontSize: 13,
    color: "#10b981",
    marginLeft: 6,
    fontWeight: "500",
  },
  ingredientsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  ingredientsTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 8,
    color: "#1f2937",
  },
  ingredientsListContainer: {
    marginBottom: 20,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ingredientDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4f46e5",
    marginRight: 10,
  },
  ingredientText: {
    fontSize: 16,
    color: "#4b5563",
  },
  descriptionContainer: {
    marginBottom: 20,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#1f2937",
  },
  descriptionText: {
    fontSize: 15,
    lineHeight: 24,
    color: "#4b5563",
  },
  servingInfoContainer: {
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 16,
  },
  servingInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  servingInfoLabel: {
    fontSize: 14,
    color: "#6b7280",
    marginLeft: 10,
  },
  servingInfoValue: {
    fontSize: 15,
    fontWeight: "500",
    color: "#1f2937",
    marginLeft: 10,
  },
  benefitsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  benefitsTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 8,
    color: "#1f2937",
  },
  benefitsList: {
    marginBottom: 16,
  },
  benefitItem: {
    flexDirection: "row",
    marginBottom: 16,
  },
  benefitIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  benefitText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: "#4b5563",
    paddingTop: 4,
  },
  healthScoreSummary: {
    backgroundColor: "#f9fafb",
    borderRadius: 16,
    padding: 16,
    marginVertical: 16,
  },
  healthScoreCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  healthScoreCircleLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  healthScoreValueLarge: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 32,
  },
  healthScoreSummaryLabel: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 4,
  },
  healthScoreSummaryText: {
    fontSize: 20,
    fontWeight: "600",
  },
  nutritionSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionSummaryItem: {
    alignItems: 'center',
  },
  nutritionSummaryValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 4,
  },
  nutritionSummaryLabel: {
    fontSize: 14,
    color: "#6b7280",
  },
  infoNote: {
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    alignItems: 'flex-start',
  },
  infoNoteText: {
    flex: 1,
    fontSize: 13,
    color: "#6b7280",
    marginLeft: 10,
    lineHeight: 20,
  },
  actionButtons: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    flexDirection: 'row',
  },
  addToCartButton: {
    flex: 3,
    borderRadius: 12,
    backgroundColor: "#4f46e5",
    marginRight: 8,
  },
  shareButton: {
    flex: 1,
    borderRadius: 12,
    borderColor: "#4f46e5",
  },
  buttonContent: {
    height: 48,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  // Product Selector Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  productSelectorModal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.8,
  },
  productSelectorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  productSelectorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    margin: 16,
    backgroundColor: '#f3f4f6',
    elevation: 0,
    borderRadius: 12,
  },
  searchBarInput: {
    fontSize: 14,
  },
  categoryFilterContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoryFilterScroll: {
    paddingRight: 16,
  },
  categoryItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  selectedCategoryItem: {
    backgroundColor: '#4f46e5',
  },
  categoryItemText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4b5563',
  },
  selectedCategoryItemText: {
    color: '#fff',
  },
  productList: {
    maxHeight: 400,
  },
  productListContent: {
    padding: 16,
    paddingTop: 0,
  },
  productItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  selectedProductItem: {
    borderColor: '#4f46e5',
    borderWidth: 2,
    backgroundColor: 'rgba(79, 70, 229, 0.05)',
  },
  productItemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  productItemInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  productItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 6,
  },
  productItemDetails: {
    flexDirection: 'column',
  },
  productItemCategory: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  productItemCategoryText: {
    fontSize: 13,
    color: '#6b7280',
    marginLeft: 4,
  },
  productItemStats: {
    flexDirection: 'row',
  },
  productItemStat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  productItemStatText: {
    fontSize: 13,
    color: '#6b7280',
    marginLeft: 4,
  },
  selectedProductIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  emptyListContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyListText: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 12,
  },
})