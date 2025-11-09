import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Image,
  Text,
  Dimensions,
  FlatList,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { Button, ActivityIndicator, useTheme, Chip, Snackbar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { 
  ShoppingBag, 
  Heart, 
  Star, 
  Filter, 
  ChevronRight, 
  Search, 
  Bookmark, 
  X,
  ArrowUp,
  ArrowDown
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";

// Get screen dimensions for responsive design
const { width } = Dimensions.get("window");
const cardWidth = width * 0.42;

// Mock data for recommendations
const allRecommendations = {
  forYou: [
    {
      id: "1",
      name: "Organic Bananas",
      image: "https://via.placeholder.com/150/FFD700/000000?text=Bananas",
      price: 0.49,
      unit: "lb",
      category: "Fruits",
      rating: 4.8,
      reviews: 245,
      healthScore: 85,
      tags: ["Organic", "Fresh"],
      isFavorite: false,
    },
    {
      id: "2",
      name: "Avocado",
      image: "https://via.placeholder.com/150/2E8B57/FFFFFF?text=Avocado",
      price: 1.99,
      unit: "each",
      category: "Fruits",
      rating: 4.7,
      reviews: 189,
      healthScore: 90,
      tags: ["Fresh", "Ripe"],
      isFavorite: false,
    },
    {
      id: "3",
      name: "Strawberries",
      image: "https://via.placeholder.com/150/FF6347/FFFFFF?text=Strawberries",
      price: 3.99,
      unit: "box",
      category: "Fruits",
      rating: 4.5,
      reviews: 156,
      healthScore: 80,
      tags: ["Seasonal", "Fresh"],
      isFavorite: false,
    },
  ],
  healthyChoices: [
    {
      id: "5",
      name: "Spinach",
      image: "https://via.placeholder.com/150/228B22/FFFFFF?text=Spinach",
      price: 2.49,
      unit: "bunch",
      category: "Vegetables",
      rating: 4.6,
      reviews: 98,
      healthScore: 95,
      tags: ["Organic", "Iron Rich"],
      isFavorite: false,
    },
    {
      id: "6",
      name: "Quinoa",
      image: "https://via.placeholder.com/150/DEB887/000000?text=Quinoa",
      price: 5.99,
      unit: "lb",
      category: "Pantry",
      rating: 4.7,
      reviews: 124,
      healthScore: 92,
      tags: ["Protein", "Gluten-Free"],
      isFavorite: false,
    },
    {
      id: "7",
      name: "Greek Yogurt",
      image: "https://via.placeholder.com/150/FFFAFA/000000?text=Yogurt",
      price: 3.49,
      unit: "32oz",
      category: "Dairy",
      rating: 4.5,
      reviews: 87,
      healthScore: 88,
      tags: ["Protein", "Probiotic"],
      isFavorite: false,
    },
  ],
  budgetFriendly: [
    {
      id: "8",
      name: "Brown Rice",
      image: "https://via.placeholder.com/150/CD853F/FFFFFF?text=Rice",
      price: 1.99,
      unit: "lb",
      category: "Pantry",
      rating: 4.3,
      reviews: 76,
      healthScore: 85,
      tags: ["Whole Grain", "Fiber"],
      isFavorite: false,
    },
    {
      id: "9",
      name: "Canned Beans",
      image: "https://via.placeholder.com/150/8B4513/FFFFFF?text=Beans",
      price: 0.89,
      unit: "can",
      category: "Pantry",
      rating: 4.2,
      reviews: 65,
      healthScore: 80,
      tags: ["Protein", "Fiber"],
      isFavorite: false,
    },
  ],
  frequentlyBought: [
    {
      id: "10",
      name: "Almond Milk",
      image: "https://via.placeholder.com/150/FAEBD7/000000?text=Almond+Milk",
      price: 3.49,
      unit: "half-gallon",
      category: "Beverages",
      rating: 4.6,
      reviews: 112,
      healthScore: 87,
      tags: ["Dairy-Free", "Calcium"],
      isFavorite: false,
    },
    {
      id: "11",
      name: "Eggs",
      image: "https://via.placeholder.com/150/FFFACD/000000?text=Eggs",
      price: 2.99,
      unit: "dozen",
      category: "Dairy",
      rating: 4.8,
      reviews: 203,
      healthScore: 90,
      tags: ["Protein", "Organic"],
      isFavorite: false,
    },
    {
      id: "12",
      name: "Whole Wheat Bread",
      image: "https://via.placeholder.com/150/D2B48C/000000?text=Bread",
      price: 3.49,
      unit: "loaf",
      category: "Bakery",
      rating: 4.4,
      reviews: 87,
      healthScore: 75,
      tags: ["Whole Grain", "Fiber"],
      isFavorite: false,
    },
    {
      id: "13",
      name: "Frozen Berries",
      image: "https://via.placeholder.com/150/8A2BE2/FFFFFF?text=Berries",
      price: 4.99,
      unit: "bag",
      category: "Frozen",
      rating: 4.5,
      reviews: 76,
      healthScore: 82,
      tags: ["Antioxidants", "No Sugar Added"],
      isFavorite: false,
    },
  ],
};

// Flatten all products into a single array for search
const allProducts = Object.values(allRecommendations).flat();

const categories = ["All", "Fruits", "Vegetables", "Dairy", "Meat", "Bakery", "Pantry", "Frozen", "Beverages"];

export default function RecommendationsScreen({ navigation }) {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [filterOptions, setFilterOptions] = useState({
    organic: false,
    glutenFree: false,
    dairyFree: false,
    vegan: false,
  });
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [recommendations, setRecommendations] = useState(allRecommendations);
  const [favorites, setFavorites] = useState({});
  const [sortOption, setSortOption] = useState("recommended");
  
  // Search functionality
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  // Custom theme colors
  const colors = {
    primary: "#10b981", // Green
    secondary: "#f97316", // Orange
    background: "#f8fafc",
    card: "#ffffff",
    text: "#1e293b",
    textLight: "#64748b",
    accent: "#f59e0b",
  };

  // Animate filter panel
  const filterAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(filterAnimation, {
      toValue: showFilters ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [showFilters]);

  // Filter recommendations based on selected category, filter options, and sort option
  useEffect(() => {
    filterRecommendations();
  }, [selectedCategory, filterOptions, sortOption]);

  // Search functionality
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }
    
    const query = searchQuery.toLowerCase();
    const results = allProducts.filter(item => 
      item.name.toLowerCase().includes(query) || 
      item.category.toLowerCase().includes(query) ||
      item.tags.some(tag => tag.toLowerCase().includes(query))
    );
    
    // Apply sorting to search results
    const sortedResults = sortProducts(results);
    setSearchResults(sortedResults);
  }, [searchQuery, sortOption]);

  const sortProducts = (products) => {
    const sorted = [...products];
    
    switch (sortOption) {
      case "price_low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price_high":
        return sorted.sort((a, b) => b.price - a.price);
      case "health_score":
        return sorted.sort((a, b) => b.healthScore - a.healthScore);
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);
      case "recommended":
      default:
        // For recommended, we'll use a combination of rating and health score
        return sorted.sort((a, b) => (b.rating * 0.7 + b.healthScore * 0.3) - (a.rating * 0.7 + a.healthScore * 0.3));
    }
  };

  const filterRecommendations = () => {
    // Create a deep copy of the original data
    const filteredData = {};
    
    // Filter each section based on category and filter options
    Object.keys(allRecommendations).forEach(section => {
      let sectionProducts = [...allRecommendations[section]];
      
      // Filter by category
      if (selectedCategory !== "All") {
        sectionProducts = sectionProducts.filter(item => item.category === selectedCategory);
      }
      
      // Filter by options
      if (filterOptions.organic) {
        sectionProducts = sectionProducts.filter(item => item.tags.includes("Organic"));
      }
      if (filterOptions.glutenFree) {
        sectionProducts = sectionProducts.filter(item => item.tags.includes("Gluten-Free"));
      }
      if (filterOptions.dairyFree) {
        sectionProducts = sectionProducts.filter(item => item.tags.includes("Dairy-Free"));
      }
      if (filterOptions.vegan) {
        sectionProducts = sectionProducts.filter(item => item.tags.includes("Vegan"));
      }
      
      // Sort the products
      filteredData[section] = sortProducts(sectionProducts);
    });
    
    setRecommendations(filteredData);
  };

  const handleAddToCart = (item) => {
    // Show success message
    setSnackbarMessage(`${item.name} added to cart successfully!`);
    setSnackbarVisible(true);
  };

  const toggleFavorite = (itemId) => {
    setFavorites(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const applyFilters = () => {
    filterRecommendations();
    setShowFilters(false);
  };

  const renderRecommendationItem = ({ item, section }) => (
    <TouchableOpacity
      style={styles.itemCard}
      onPress={() => navigation.navigate("NutritionalValueScreen", { productId: item.id })}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.itemImage} />
        <TouchableOpacity 
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(item.id)}
        >
          <Heart 
            size={18} 
            color="#fff" 
            fill={favorites[item.id] ? "#ef4444" : "none"} 
          />
        </TouchableOpacity>
        
        {item.healthScore > 85 && (
          <View style={styles.healthScoreBadge}>
            <Text style={styles.healthScoreText}>{item.healthScore}%</Text>
          </View>
        )}
      </View>
      
      <View style={styles.itemContent}>
        <View style={styles.ratingContainer}>
          <Star size={12} color={colors.accent} fill={colors.accent} />
          <Text style={styles.ratingText}>
            {item.rating} ({item.reviews})
          </Text>
        </View>
        
        <Text style={styles.itemName} numberOfLines={2}>
          {item.name}
        </Text>
        
        <View style={styles.tagsContainer}>
          {item.tags.slice(0, 2).map((tag, index) => (
            <View key={index} style={styles.tagChip}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.priceRow}>
          <Text style={styles.itemPrice}>
            ${item.price.toFixed(2)} <Text style={styles.itemUnit}>/{item.unit}</Text>
          </Text>
          
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => handleAddToCart(item)}
          >
            <ShoppingBag size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderSectionHeader = (title, items, icon) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleContainer}>
        {icon}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      
      {items?.length > 0 && (
        <TouchableOpacity style={styles.seeAllButton} onPress={() => {}}>
          <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
          <ChevronRight size={16} color={colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={['#10b981', '#059669']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Recommendations</Text>
            <Text style={styles.headerSubtitle}>Personalized for you</Text>
          </View>
          
          <View style={styles.headerButtons}>
            <TouchableOpacity 
              style={styles.filterButtonHeader}
              onPress={() => setShowFilters(!showFilters)}
            >
              <Filter size={20} color="#fff" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.searchButton}
              onPress={() => setSearchModalVisible(true)}
            >
              <Search size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Filter Panel */}
      <Animated.View
        style={[
          styles.filterPanel,
          {
            maxHeight: filterAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 500],
            }),
            opacity: filterAnimation,
            marginBottom: filterAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 10],
            }),
          },
        ]}
      >
        {showFilters && (
          <View style={styles.filterContent}>
            <View style={styles.filterHeader}>
              <Text style={styles.filterHeaderTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setShowFilters(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.filterTitle}>Dietary Preferences</Text>
            <View style={styles.filterChips}>
              <Chip 
                mode="outlined" 
                selected={filterOptions.organic}
                onPress={() => setFilterOptions({...filterOptions, organic: !filterOptions.organic})}
                style={[styles.filterChip, filterOptions.organic && styles.selectedChip]}
                selectedColor={filterOptions.organic ? "#fff" : undefined}
              >
                Organic
              </Chip>
              <Chip 
                mode="outlined" 
                selected={filterOptions.glutenFree}
                onPress={() => setFilterOptions({...filterOptions, glutenFree: !filterOptions.glutenFree})}
                style={[styles.filterChip, filterOptions.glutenFree && styles.selectedChip]}
                selectedColor={filterOptions.glutenFree ? "#fff" : undefined}
              >
                Gluten Free
              </Chip>
              <Chip 
                mode="outlined" 
                selected={filterOptions.dairyFree}
                onPress={() => setFilterOptions({...filterOptions, dairyFree: !filterOptions.dairyFree})}
                style={[styles.filterChip, filterOptions.dairyFree && styles.selectedChip]}
                selectedColor={filterOptions.dairyFree ? "#fff" : undefined}
              >
                Dairy Free
              </Chip>
              <Chip 
                mode="outlined" 
                selected={filterOptions.vegan}
                onPress={() => setFilterOptions({...filterOptions, vegan: !filterOptions.vegan})}
                style={[styles.filterChip, filterOptions.vegan && styles.selectedChip]}
                selectedColor={filterOptions.vegan ? "#fff" : undefined}
              >
                Vegan
              </Chip>
            </View>
            
            <Text style={styles.filterTitle}>Sort By</Text>
            <View style={styles.filterChips}>
              <Chip 
                mode="outlined" 
                selected={sortOption === "recommended"}
                onPress={() => setSortOption("recommended")}
                style={[styles.filterChip, sortOption === "recommended" && styles.selectedChip]}
                selectedColor={sortOption === "recommended" ? "#fff" : undefined}
              >
                Recommended
              </Chip>
              <Chip 
                mode="outlined" 
                selected={sortOption === "price_low"}
                onPress={() => setSortOption("price_low")}
                style={[styles.filterChip, sortOption === "price_low" && styles.selectedChip]}
                selectedColor={sortOption === "price_low" ? "#fff" : undefined}
                icon={() => <ArrowUp size={14} color={sortOption === "price_low" ? "#fff" : "#64748b"} />}
              >
                Price: Low to High
              </Chip>
              <Chip 
                mode="outlined" 
                selected={sortOption === "price_high"}
                onPress={() => setSortOption("price_high")}
                style={[styles.filterChip, sortOption === "price_high" && styles.selectedChip]}
                selectedColor={sortOption === "price_high" ? "#fff" : undefined}
                icon={() => <ArrowDown size={14} color={sortOption === "price_high" ? "#fff" : "#64748b"} />}
              >
                Price: High to Low
              </Chip>
              <Chip 
                mode="outlined" 
                selected={sortOption === "health_score"}
                onPress={() => setSortOption("health_score")}
                style={[styles.filterChip, sortOption === "health_score" && styles.selectedChip]}
                selectedColor={sortOption === "health_score" ? "#fff" : undefined}
              >
                Health Score
              </Chip>
              <Chip 
                mode="outlined" 
                selected={sortOption === "rating"}
                onPress={() => setSortOption("rating")}
                style={[styles.filterChip, sortOption === "rating" && styles.selectedChip]}
                selectedColor={sortOption === "rating" ? "#fff" : undefined}
              >
                Rating
              </Chip>
            </View>
            
            <TouchableOpacity 
              style={styles.applyFilterButton}
              onPress={applyFilters}
            >
              <Text style={styles.applyFilterText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>

      {/* Category Filters - Redesigned */}
      <View style={styles.categoryContainer}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoriesContainer}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton, 
                selectedCategory === item && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text 
                style={[
                  styles.categoryButtonText, 
                  selectedCategory === item && styles.categoryButtonTextActive
                ]}
              >
                {item}
              </Text>
              {selectedCategory === item && <View style={styles.categoryIndicator} />}
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Recommendations */}
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        {/* For You Section */}
        {recommendations.forYou && recommendations.forYou.length > 0 && (
          <>
            {renderSectionHeader(
              "For You", 
              recommendations.forYou,
              <Star size={18} color={colors.primary} fill={colors.primary} style={{marginRight: 6}} />
            )}
            <FlatList
              data={recommendations.forYou}
              renderItem={({item}) => renderRecommendationItem({item, section: "forYou"})}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          </>
        )}

        {/* Healthy Choices Section */}
        {recommendations.healthyChoices && recommendations.healthyChoices.length > 0 && (
          <>
            {renderSectionHeader(
              "Healthy Choices", 
              recommendations.healthyChoices,
              <Bookmark size={18} color={colors.primary} style={{marginRight: 6}} />
            )}
            <FlatList
              data={recommendations.healthyChoices}
              renderItem={({item}) => renderRecommendationItem({item, section: "healthyChoices"})}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          </>
        )}

        {/* Budget Friendly Section */}
        {recommendations.budgetFriendly && recommendations.budgetFriendly.length > 0 && (
          <>
            {renderSectionHeader(
              "Budget Friendly", 
              recommendations.budgetFriendly,
              <Text style={{marginRight: 6, fontSize: 16, color: colors.primary}}>$</Text>
            )}
            <FlatList
              data={recommendations.budgetFriendly}
              renderItem={({item}) => renderRecommendationItem({item, section: "budgetFriendly"})}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          </>
        )}

        {/* Frequently Bought Section */}
        {recommendations.frequentlyBought && recommendations.frequentlyBought.length > 0 && (
          <>
            {renderSectionHeader(
              "Frequently Bought", 
              recommendations.frequentlyBought,
              <ShoppingBag size={18} color={colors.primary} style={{marginRight: 6}} />
            )}
            <FlatList
              data={recommendations.frequentlyBought}
              renderItem={({item}) => renderRecommendationItem({item, section: "frequentlyBought"})}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={[styles.horizontalList, { marginBottom: 20 }]}
            />
          </>
        )}
        
        {/* Show a message if no products match the filters */}
        {Object.values(recommendations).every(section => !section || section.length === 0) && (
          <View style={styles.noResultsContainer}>
            <Text style={styles.noResultsText}>No products match your filters</Text>
            <TouchableOpacity 
              style={styles.resetFiltersButton}
              onPress={() => {
                setSelectedCategory("All");
                setFilterOptions({
                  organic: false,
                  glutenFree: false,
                  dairyFree: false,
                  vegan: false,
                });
                setSortOption("recommended");
              }}
            >
              <Text style={styles.resetFiltersText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
      
      {/* Search Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={searchModalVisible}
        onRequestClose={() => setSearchModalVisible(false)}
      >
        <SafeAreaView style={styles.searchModalContainer}>
          <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
          >
            <View style={styles.searchHeader}>
              <View style={styles.searchInputContainer}>
                <Search size={20} color="#64748b" style={styles.searchIcon} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search products..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoFocus
                  clearButtonMode="while-editing"
                />
              </View>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => {
                  setSearchModalVisible(false);
                  setSearchQuery("");
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
            
            {/* Sort options in search */}
            <View style={styles.searchSortContainer}>
              <Text style={styles.searchSortLabel}>Sort by:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity 
                  style={[styles.searchSortOption, sortOption === "recommended" && styles.searchSortOptionActive]}
                  onPress={() => setSortOption("recommended")}
                >
                  <Text style={[styles.searchSortText, sortOption === "recommended" && styles.searchSortTextActive]}>
                    Recommended
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.searchSortOption, sortOption === "price_low" && styles.searchSortOptionActive]}
                  onPress={() => setSortOption("price_low")}
                >
                  <Text style={[styles.searchSortText, sortOption === "price_low" && styles.searchSortTextActive]}>
                    Price: Low to High
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.searchSortOption, sortOption === "price_high" && styles.searchSortOptionActive]}
                  onPress={() => setSortOption("price_high")}
                >
                  <Text style={[styles.searchSortText, sortOption === "price_high" && styles.searchSortTextActive]}>
                    Price: High to Low
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.searchSortOption, sortOption === "health_score" && styles.searchSortOptionActive]}
                  onPress={() => setSortOption("health_score")}
                >
                  <Text style={[styles.searchSortText, sortOption === "health_score" && styles.searchSortTextActive]}>
                    Health Score
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
            
            {/* Search results */}
            {searchQuery.trim() !== "" && (
              <View style={styles.searchResultsContainer}>
                <Text style={styles.searchResultsTitle}>
                  {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} for "{searchQuery}"
                </Text>
                
                {searchResults.length > 0 ? (
                  <FlatList
                    data={searchResults}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    renderItem={({item}) => (
                      <View style={styles.searchResultItem}>
                        {renderRecommendationItem({item, section: "search"})}
                      </View>
                    )}
                    contentContainerStyle={styles.searchResultsList}
                  />
                ) : (
                  <View style={styles.noSearchResults}>
                    <Text style={styles.noSearchResultsText}>No products found</Text>
                    <Text style={styles.noSearchResultsSubtext}>Try a different search term</Text>
                  </View>
                )}
              </View>
            )}
            
            {/* Recent searches or suggestions when no query */}
            {searchQuery.trim() === "" && (
              <View style={styles.searchSuggestionsContainer}>
                <Text style={styles.searchSuggestionsTitle}>Popular Searches</Text>
                <FlatList
                  data={["Organic", "Fruits", "Vegetables", "Gluten-Free", "Dairy-Free"]}
                  keyExtractor={(item) => item}
                  renderItem={({item}) => (
                    <TouchableOpacity 
                      style={styles.searchSuggestionItem}
                      onPress={() => setSearchQuery(item)}
                    >
                      <Search size={16} color="#64748b" />
                      <Text style={styles.searchSuggestionText}>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            )}
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
      
      {/* Snackbar for cart confirmation */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={2000}
        style={styles.snackbar}
        action={{
          label: 'View Cart',
          onPress: () => {
            // Navigate to cart
          },
        }}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 15,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  filterButtonHeader: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterPanel: {
    backgroundColor: "#fff",
    borderRadius: 15,
    marginHorizontal: 20,
    marginTop: 10,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  filterContent: {
    padding: 15,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  filterHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1e293b",
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  filterChip: {
    marginRight: 8,
    marginBottom: 8,
    borderColor: '#e2e8f0',
  },
  selectedChip: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  applyFilterButton: {
    backgroundColor: '#10b981',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  applyFilterText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  categoryContainer: {
    backgroundColor: '#fff',
    paddingVertical: 5,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 15,
    position: 'relative',
  },
  categoryButtonActive: {
    backgroundColor: 'transparent',
  },
  categoryButtonText: {
    fontSize: 15,
    color: "#64748b",
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: "#10b981",
    fontWeight: '700',
  },
  categoryIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#10b981',
    borderRadius: 3,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e293b",
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "500",
  },
  horizontalList: {
    paddingRight: 10,
  },
  itemCard: {
    width: cardWidth,
    marginRight: 12,
    borderRadius: 16,
    backgroundColor: '#fff',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
    marginBottom: 5,
  },
  imageContainer: {
    position: 'relative',
    height: 140,
  },
  itemImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
    padding: 8,
  },
  healthScoreBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: '#10b981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  healthScoreText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  itemContent: {
    padding: 12,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 12,
    color: "#64748b",
  },
  itemName: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    color: "#1e293b",
    height: 40,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  tagChip: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 10,
    color: "#64748b",
    fontWeight: '500',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#10b981",
  },
  itemUnit: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "normal",
  },
  addButton: {
    backgroundColor: '#10b981',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  snackbar: {
    backgroundColor: '#1e293b',
    borderRadius: 8,
    marginBottom: 20,
    marginHorizontal: 20,
  },
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 15,
  },
  resetFiltersButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  resetFiltersText: {
    color: '#fff',
    fontWeight: '600',
  },
  // Search Modal Styles
  searchModalContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: '#1e293b',
  },
  cancelButton: {
    marginLeft: 10,
    paddingVertical: 8,
    paddingHorizontal: 5,
  },
  cancelButtonText: {
    color: '#10b981',
    fontSize: 16,
    fontWeight: '500',
  },
  searchSortContainer: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  searchSortLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
    marginBottom: 8,
  },
  searchSortOption: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    marginRight: 8,
  },
  searchSortOptionActive: {
    backgroundColor: '#10b981',
  },
  searchSortText: {
    fontSize: 14,
    color: '#64748b',
  },
  searchSortTextActive: {
    color: '#fff',
    fontWeight: '500',
  },
  searchResultsContainer: {
    flex: 1,
    padding: 15,
  },
  searchResultsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  searchResultsList: {
    paddingBottom: 20,
  },
  searchResultItem: {
    width: '50%',
    paddingHorizontal: 5,
    marginBottom: 10,
  },
  noSearchResults: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  noSearchResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  noSearchResultsSubtext: {
    fontSize: 14,
    color: '#64748b',
  },
  searchSuggestionsContainer: {
    flex: 1,
    padding: 15,
  },
  searchSuggestionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  searchSuggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  searchSuggestionText: {
    fontSize: 16,
    color: '#1e293b',
    marginLeft: 12,
  },
});