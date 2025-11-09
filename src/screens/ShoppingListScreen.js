import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  Switch,
  SafeAreaView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ShoppingListScreen() {
  const [categories, setCategories] = useState([
    {
      id: "fruits",
      name: "Fruits",
      emoji: "🍏",
      items: [
        { id: "apple", name: "Apple", category: "Fruits", emoji: "🍎", checked: true },
        { id: "banana", name: "Banana", category: "Fruits", emoji: "🍌", checked: false },
        { id: "orange", name: "Orange", category: "Fruits", emoji: "🍊", checked: true },
        { id: "grapes", name: "Grapes", category: "Fruits", emoji: "🍇", checked: true },
      ],
    },
    {
      id: "vegetables",
      name: "Vegetables",
      emoji: "🥦",
      items: [
        { id: "carrot", name: "Carrot", category: "Vegetables", emoji: "🥕", checked: true },
        { id: "broccoli", name: "Broccoli", category: "Vegetables", emoji: "🥦", checked: false },
        { id: "tomato", name: "Tomato", category: "Vegetables", emoji: "🍅", checked: true },
      ],
    },
    {
      id: "dairy",
      name: "Dairy",
      emoji: "🥛",
      items: [
        { id: "milk", name: "Milk", category: "Dairy", emoji: "🥛", checked: true },
        { id: "cheese", name: "Cheese", category: "Dairy", emoji: "🧀", checked: false },
        { id: "yogurt", name: "Yogurt", category: "Dairy", emoji: "🥣", checked: false },
      ],
    },
    {
      id: "bakery",
      name: "Bakery",
      emoji: "🍞",
      items: [
        { id: "bread", name: "Bread", category: "Bakery", emoji: "🍞", checked: true },
        { id: "croissant", name: "Croissant", category: "Bakery", emoji: "🥐", checked: true },
      ],
    },
    {
      id: "meat",
      name: "Meat & Seafood",
      emoji: "🥩",
      items: [
        { id: "chicken", name: "Chicken", category: "Meat & Seafood", emoji: "🍗", checked: false },
        { id: "beef", name: "Beef", category: "Meat & Seafood", emoji: "🥩", checked: false },
      ],
    },
  ]);

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", category: "", emoji: "🛒" });
  const [activeEmojiTab, setActiveEmojiTab] = useState("food");
  const [searchQuery, setSearchQuery] = useState("");

  // Emoji options
  const emojiOptions = {
    food: ["🍎","🍌","🍊","🍇","🥕","🥦","🍅","🥛","🧀","🥣","🍞","🥐","🥩","🍗","🍖","🥚","🍤","🍿","🥜","🍯","🥫","🍬","🍭","🍪","🧂","🧈","🫑","🧄","🧅"],
    drinks: ["🧃","🧊","🥤","🍷","🍺","🍹","🍸","🍶","🥛","☕","🧋","🍵","🥂","🍻","🥃","🍾","💧"],
    household: ["🧹","🧼","🧽","🧴","🧻","🪥","🪒","🧷","🧺","🧯","🔋","💡","📦","🧪","🧫","🧬"],
    other: ["📱","💻","🖨️","⌚","📷","🎮","🎧","📚","📒","✏️","🖊️","🖍️","🎨","🎭","🎪"],
  };

  // Category color mapping
  const getCategoryColor = (id) => {
    switch (id) {
      case "fruits": return { light: "#d1fae5", dark: "#10b981" };
      case "vegetables": return { light: "#dcfce7", dark: "#22c55e" };
      case "dairy": return { light: "#dbeafe", dark: "#3b82f6" };
      case "bakery": return { light: "#fef3c7", dark: "#f59e0b" };
      case "meat": return { light: "#fee2e2", dark: "#ef4444" };
      default: return { light: "#e5e7eb", dark: "#6b7280" };
    }
  };

  // Toggle item checked
  const handleToggleItem = (catId, itemId) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              items: cat.items.map((it) =>
                it.id === itemId ? { ...it, checked: !it.checked } : it
              ),
            }
          : cat
      )
    );
  };

  // Delete item
  const handleDeleteItem = (catId, itemId) => {
    Alert.alert(
      "Delete Item",
      "Are you sure you want to remove this item from your shopping list?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          onPress: () => {
            setCategories((prev) =>
              prev.map((cat) =>
                cat.id === catId
                  ? {
                      ...cat,
                      items: cat.items.filter((it) => it.id !== itemId)
                    }
                  : cat
              )
            );
          },
          style: "destructive"
        }
      ]
    );
  };

  // Add new item
  const handleAddItem = () => {
    if (!newItem.name || !newItem.category) return;
    const catObj = categories.find((c) => c.id === newItem.category);
    if (!catObj) {
      alert("Invalid category ID");
      return;
    }
    const itemObj = {
      id: Date.now().toString(),
      name: newItem.name,
      category: catObj.name,
      emoji: newItem.emoji,
      checked: false,
    };
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === newItem.category
          ? { ...cat, items: [...cat.items, itemObj] }
          : cat
      )
    );
    setNewItem({ name: "", category: "", emoji: "🛒" });
    setShowAddDialog(false);
  };

  // Filtered categories based on search
  const filtered = categories.map((cat) => ({
    ...cat,
    items: cat.items.filter((it) =>
      it.name.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  }));

  // Totals
  const totalItems = categories.reduce((s, c) => s + c.items.length, 0);
  const checkedItems = categories.reduce(
    (s, c) => s + c.items.filter((it) => it.checked).length,
    0
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity>
            <Ionicons name="bag-outline" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.headerTitle}>Shopping List</Text>
            <Text style={styles.headerSubtitle}>Let's make it easy today!</Text>
          </View>
        </View>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={16} color="#dbeafe" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search items..."
            placeholderTextColor="#dbeafe"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Categories */}
      <ScrollView style={styles.scrollContainer}>
        {filtered.map((cat) => {
          const total = cat.items.length;
          const done = cat.items.filter((it) => it.checked).length;
          const pct = total > 0 ? (done / total) * 100 : 0;
          const col = getCategoryColor(cat.id);
          return (
            <View key={cat.id} style={styles.categorySection}>
              <View style={[styles.categoryHeader, { backgroundColor: col.dark }]}>
                <View style={styles.categoryTitleContainer}>
                  <View style={styles.categoryEmoji}>
                    <Text style={styles.emojiText}>{cat.emoji}</Text>
                  </View>
                  <Text style={styles.categoryTitle}>{cat.name}</Text>
                </View>
                <View style={styles.categoryCount}>
                  <Text style={styles.categoryCountText}>{done}/{total}</Text>
                </View>
              </View>
              <View style={styles.progressBarContainer}>
                <View style={styles.progressBarBackground}>
                  <View style={[styles.progressBarFill, { width: `${pct}%`, backgroundColor: col.dark }]} />
                </View>
              </View>
              <View style={styles.itemsContainer}>
                {cat.items.map((it) => (
                  <View
                    key={it.id}
                    style={[
                      styles.itemCard,
                      it.checked && [styles.itemCardChecked, { borderLeftColor: col.dark }],
                    ]}
                  >
                    <View style={styles.itemInfo}>
                      <View style={[styles.itemEmoji, { backgroundColor: it.checked ? col.light : col.dark }]}>
                        <Text style={styles.itemEmojiText}>{it.emoji}</Text>
                      </View>
                      <View>
                        <Text style={[styles.itemName, it.checked && styles.itemNameChecked]}>
                          {it.name}
                        </Text>
                        <Text style={styles.itemCategory}>{it.category}</Text>
                      </View>
                    </View>
                    <View style={styles.itemActions}>
                      <TouchableOpacity 
                        style={styles.deleteButton}
                        onPress={() => handleDeleteItem(cat.id, it.id)}
                      >
                        <Ionicons name="trash-outline" size={18} color="#ef4444" />
                      </TouchableOpacity>
                      <Switch
                        value={it.checked}
                        onValueChange={() => handleToggleItem(cat.id, it.id)}
                        trackColor={{ false: "#e5e7eb", true: col.dark }}
                        thumbColor="#fff"
                      />
                    </View>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Floating Add */}
      <TouchableOpacity style={styles.floatingButton} onPress={() => setShowAddDialog(true)}>
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Total Progress */}
      <View style={styles.totalProgress}>
        <Text style={styles.totalProgressText}>
          Total Progress: <Text style={styles.totalProgressCount}>{checkedItems}/{totalItems}</Text>
        </Text>
      </View>

      {/* Add Item Modal */}
      <Modal visible={showAddDialog} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Item</Text>
            </View>
            <View style={styles.modalBody}>
              {/* Emoji Selector */}
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Icon</Text>
                <View style={styles.selectedEmojiContainer}>
                  <View style={styles.selectedEmoji}>
                    <Text style={styles.selectedEmojiText}>{newItem.emoji}</Text>
                  </View>
                  <Text style={styles.selectedEmojiLabel}>Selected icon</Text>
                </View>
                <View style={styles.emojiTabsContainer}>
                  <View style={styles.emojiTabs}>
                    {["food","drinks","household","other"].map((tab) => (
                      <TouchableOpacity
                        key={tab}
                        style={[styles.emojiTab, activeEmojiTab===tab && styles.emojiTabActive]}
                        onPress={()=>setActiveEmojiTab(tab)}
                      >
                        <Text style={[styles.emojiTabText, activeEmojiTab===tab && styles.emojiTabTextActive]}>
                          {tab[0].toUpperCase()+tab.slice(1)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <ScrollView style={styles.emojiGrid} contentContainerStyle={styles.emojiGridContent}>
                    {emojiOptions[activeEmojiTab].map((e) => (
                      <TouchableOpacity
                        key={e}
                        style={[styles.emojiOption, newItem.emoji===e&&styles.emojiOptionSelected]}
                        onPress={()=>setNewItem({...newItem,emoji:e})}
                      >
                        <Text style={styles.emojiOptionText}>{e}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </View>

              {/* Name */}
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Name</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Enter item name"
                  value={newItem.name}
                  onChangeText={(t)=>setNewItem({...newItem,name:t})}
                />
              </View>

              {/* Category */}
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Category</Text>
                <View style={styles.categorySelector}>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {categories.map((cat) => {
                      const col = getCategoryColor(cat.id);
                      const selected = newItem.category===cat.id;
                      return (
                        <TouchableOpacity
                          key={cat.id}
                          style={[
                            styles.categorySelectorItem,
                            selected && {
                              backgroundColor: col.light,
                              borderColor: col.dark,
                            },
                          ]}
                          onPress={()=>setNewItem({...newItem,category:cat.id})}
                        >
                          <Text style={styles.categorySelectorEmoji}>{cat.emoji}</Text>
                          <Text style={[
                            styles.categorySelectorText,
                            selected && { color: col.dark, fontWeight:"bold" }
                          ]}>
                            {cat.name}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>
              </View>
            </View>
            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={()=>setShowAddDialog(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.addItemButton,
                  (!newItem.name||!newItem.category)&&styles.addItemButtonDisabled
                ]}
                onPress={handleAddItem}
                disabled={!newItem.name||!newItem.category}
              >
                <Text style={styles.addItemButtonText}>Add Item</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f9ff" },
  header: { backgroundColor: "#3b82f6", paddingTop: 50, paddingBottom: 20, paddingHorizontal: 16 },
  headerContent: { flexDirection:"row", alignItems:"center", justifyContent:"center", marginBottom: 16 },
  headerTitle: { fontSize:24, fontWeight:"bold", color:"#ffffff" },
  headerSubtitle: { fontSize:14, color:"#dbeafe", marginLeft: 8 },
  searchContainer: {
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"rgba(255,255,255,0.2)",
    borderRadius:50,
    paddingHorizontal:16,
    paddingVertical:8,
    borderWidth:1,
    borderColor:"rgba(255,255,255,0.3)",
  },
  searchInput: { flex:1, color:"#ffffff", fontSize:16 },
  scrollContainer: { flex:1, paddingHorizontal:16, paddingTop:16 },
  categorySection: { marginBottom:24 },
  categoryHeader: {
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    padding:12,
    borderRadius:12,
    marginBottom:8,
  },
  categoryTitleContainer: { flexDirection:"row", alignItems:"center" },
  categoryEmoji: {
    width:32, height:32, borderRadius:16,
    backgroundColor:"rgba(255,255,255,0.2)",
    justifyContent:"center", alignItems:"center", marginRight:8,
  },
  emojiText: { fontSize:16 },
  categoryTitle: { fontSize:16, fontWeight:"bold", color:"#ffffff" },
  categoryCount: { backgroundColor:"rgba(255,255,255,0.2)", paddingHorizontal:8, paddingVertical:4, borderRadius:50 },
  categoryCountText: { fontSize:12, color:"#ffffff" },
  progressBarContainer: { marginBottom:16 },
  progressBarBackground: { height:6, backgroundColor:"#e5e7eb", borderRadius:3, overflow:"hidden" },
  progressBarFill: { height:"100%" },
  itemsContainer: { gap:12 },
  itemCard: {
    flexDirection:"row", justifyContent:"space-between",
    alignItems:"center", backgroundColor:"#ffffff",
    borderRadius:12, padding:16, shadowColor:"#000",
    shadowOffset:{ width:0,height:2 }, shadowOpacity:0.05,
    shadowRadius:4, elevation:2, marginBottom:8,
  },
  itemCardChecked: { backgroundColor:"#f9fafb", borderLeftWidth:4 },
  itemInfo: { flexDirection:"row", alignItems:"center" },
  itemEmoji: { width:40, height:40, borderRadius:20, justifyContent:"center", alignItems:"center", marginRight:12 },
  itemEmojiText: { fontSize:20, color:"#ffffff" },
  itemName: { fontSize:16, fontWeight:"500", color:"#1f2937" },
  itemNameChecked: { textDecorationLine:"line-through", color:"#9ca3af" },
  itemCategory: { fontSize:12, color:"#6b7280" },
  itemActions: { flexDirection: "row", alignItems: "center" },
  deleteButton: { 
    padding: 8, 
    marginRight: 12,
  },
  floatingButton: {
    position:"absolute", bottom:24, alignSelf:"center",
    width:64, height:64, borderRadius:32,
    backgroundColor:"#3b82f6", justifyContent:"center",
    alignItems:"center", shadowColor:"#3b82f6",
    shadowOffset:{ width:0,height:4 }, shadowOpacity:0.3,
    shadowRadius:8, elevation:5,
  },
  totalProgress: {
    position:"absolute", bottom:24, right:16,
    backgroundColor:"#ffffff", paddingHorizontal:16,
    paddingVertical:8, borderRadius:50, shadowColor:"#000",
    shadowOffset:{ width:0,height:2 }, shadowOpacity:0.1,
    shadowRadius:4, elevation:2, borderWidth:1, borderColor:"#f3f4f6",
  },
  totalProgressText: { fontSize:12, fontWeight:"500", color:"#6b7280" },
  totalProgressCount: { fontWeight:"bold", color:"#3b82f6" },
  modalOverlay: { flex:1, backgroundColor:"rgba(0,0,0,0.5)", justifyContent:"center", alignItems:"center", padding:16 },
  modalContent: { backgroundColor:"#ffffff", borderRadius:16, width:"100%", padding:20, shadowColor:"#000", shadowOffset:{ width:0,height:4 }, shadowOpacity:0.2, shadowRadius:8, elevation:4, maxHeight:"80%" },
  modalHeader: { alignItems:"center", marginBottom:20 },
  modalTitle: { fontSize:20, fontWeight:"bold", color:"#3b82f6" },
  modalBody: { marginBottom:20 },
  formGroup: { marginBottom:16 },
  formLabel: { fontSize:14, fontWeight:"500", color:"#4b5563", marginBottom:8 },
  selectedEmojiContainer: { flexDirection:"row", alignItems:"center", marginBottom:12 },
  selectedEmoji: { width:48, height:48, borderRadius:8, backgroundColor:"#dbeafe", justifyContent:"center", alignItems:"center", marginRight:12 },
  selectedEmojiText: { fontSize:24 },
  selectedEmojiLabel: { fontSize:14, color:"#6b7280" },
  emojiTabsContainer: { borderRadius:8, overflow:"hidden" },
  emojiTabs: { flexDirection:"row", backgroundColor:"#f3f4f6", marginBottom:8 },
  emojiTab: { flex:1, paddingVertical:8, alignItems:"center" },
  emojiTabActive: { backgroundColor:"#3b82f6" },
  emojiTabText: { fontSize:14, color:"#6b7280" },
  emojiTabTextActive: { color:"#ffffff" },
  emojiGrid: { backgroundColor:"#f9fafb", borderRadius:8, padding:12, height:150 },
  emojiGridContent: { flexDirection:"row", flexWrap:"wrap" },
  emojiOption: { width:36, height:36, justifyContent:"center", alignItems:"center", borderRadius:8, margin:4 },
  emojiOptionSelected: { backgroundColor:"#3b82f6", transform:[{ scale:1.1 }], shadowColor:"#3b82f6", shadowOffset:{ width:0,height:2 }, shadowOpacity:0.3, shadowRadius:4, elevation:2 },
  emojiOptionText: { fontSize:20 },
  formInput: { borderWidth:1, borderColor:"#d1d5db", borderRadius:8, paddingHorizontal:12, paddingVertical:10, fontSize:16 },
  categorySelector: { marginBottom:8 },
  categorySelectorItem: { flexDirection:"row", alignItems:"center", paddingHorizontal:12, paddingVertical:8, borderRadius:8, marginRight:8, borderWidth:1, borderColor:"#d1d5db" },
  categorySelectorEmoji: { fontSize:16, marginRight:4 },
  categorySelectorText: { fontSize:14, color:"#4b5563" },
  modalFooter: { flexDirection:"row", justifyContent:"flex-end" },
  cancelButton: { paddingVertical:10, paddingHorizontal:16, borderRadius:8, borderWidth:1, borderColor:"#d1d5db", marginRight:8 },
  cancelButtonText: { color:"#4b5563" },
  addItemButton: { backgroundColor:"#3b82f6", paddingVertical:10, paddingHorizontal:16, borderRadius:8 },
  addItemButtonDisabled: { backgroundColor:"#93c5fd" },
  addItemButtonText: { color:"#ffffff", fontWeight:"500" },
});