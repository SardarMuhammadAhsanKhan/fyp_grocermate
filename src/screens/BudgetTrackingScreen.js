"use client"

import { useState, useEffect, useRef } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  Alert,
  Animated,
  Platform,
  StatusBar,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import CustomHeader from "../../components/CustomHeader"

const BudgetTrackingScreen = () => {
  const [totalBudget, setTotalBudget] = useState(100)
  const [remainingBudget, setRemainingBudget] = useState(totalBudget)
  const [cartItems, setCartItems] = useState([])
  const [newItem, setNewItem] = useState({ name: "", price: "" })
  const [showForm, setShowForm] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [showBudgetDialog, setShowBudgetDialog] = useState(false)
  const [newBudget, setNewBudget] = useState("")
  const [editingItemId, setEditingItemId] = useState(null)
  const [editingPrice, setEditingPrice] = useState("")

  // Animated values
  const progressAnimation = useRef(new Animated.Value(0)).current
  const formAnimation = useRef(new Animated.Value(0)).current
  const cartAnimation = useRef(new Animated.Value(0)).current

  // Recompute remainingBudget & animate progress bar whenever cartItems or totalBudget changes
  useEffect(() => {
    const totalSpent = cartItems.reduce((sum, i) => sum + i.price, 0)
    const rem = totalBudget - totalSpent
    setRemainingBudget(rem)

    const pct = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0
    Animated.timing(progressAnimation, {
      toValue: Math.min(pct, 100),
      duration: 500,
      useNativeDriver: false,
    }).start()
  }, [cartItems, totalBudget, progressAnimation])

  // Animate form & cart panels
  useEffect(() => {
    Animated.timing(formAnimation, {
      toValue: showForm ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start()
    Animated.timing(cartAnimation, {
      toValue: showCart ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start()
  }, [showForm, showCart, formAnimation, cartAnimation])

  // Add a new item
  const handleAddItem = () => {
    if (!newItem.name || !newItem.price || isNaN(Number(newItem.price))) {
      Alert.alert("Invalid Input", "Please enter a valid item name and price")
      return
    }
    const price = Number.parseFloat(newItem.price)
    setIsAdding(true)
    setTimeout(() => {
      setCartItems([...cartItems, { id: Date.now().toString(), name: newItem.name, price }])
      setNewItem({ name: "", price: "" })
      setIsAdding(false)
    }, 300)
  }

  // Remove from cart
  const handleRemoveItem = (id) => setCartItems(cartItems.filter((i) => i.id !== id))

  // Start editing
  const handleEditItem = (id) => {
    setEditingItemId(id)
    const item = cartItems.find((i) => i.id === id)
    if (item) setEditingPrice(item.price.toString())
  }

  // Save edited price
  const handleSaveEdit = (id) => {
    if (!editingPrice || isNaN(Number(editingPrice))) {
      Alert.alert("Invalid Price", "Please enter a valid price")
      return
    }
    setCartItems(cartItems.map((i) => (i.id === id ? { ...i, price: Number(editingPrice) } : i)))
    setEditingItemId(null)
    setEditingPrice("")
  }
  const handleCancelEdit = () => {
    setEditingItemId(null)
    setEditingPrice("")
  }

  // Update budget
  const handleUpdateBudget = () => {
    if (!newBudget || isNaN(Number(newBudget)) || Number(newBudget) <= 0) {
      Alert.alert("Invalid Budget", "Please enter a valid budget amount")
      return
    }
    setTotalBudget(Number(newBudget))
    setShowBudgetDialog(false)
    setNewBudget("")
  }

  // Budget status styling
  const isLow = remainingBudget < totalBudget * 0.2
  const status =
    remainingBudget <= 0
      ? "danger"
      : remainingBudget < totalBudget * 0.2
        ? "warning"
        : remainingBudget < totalBudget * 0.5
          ? "caution"
          : "good"

  const colorMap = {
    danger: "#ef4444",
    warning: "#f59e0b",
    caution: "#eab308",
    good: "#10b981",
  }
  const bgMap = {
    danger: "#fee2e2",
    warning: "#fef3c7",
    caution: "#fef9c3",
    good: "#d1fae5",
  }

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <CustomHeader title="Budget Tracking" />

      <ScrollView style={styles.scrollContainer}>
        {/* BUDGET CONTENT */}
        <View style={styles.budgetContent}>
          {/* REMAINING CIRCLE */}
          <View style={styles.budgetDisplayContainer}>
            <View style={[styles.budgetCircleOuter, { backgroundColor: bgMap[status] }]}>
              <View style={styles.budgetCircleInner}>
                <Text style={[styles.budgetAmount, { color: colorMap[status] }]}>${remainingBudget.toFixed(2)}</Text>
                <Text style={styles.budgetLabel}>Remaining</Text>
              </View>
            </View>
          </View>

          {/* BUDGET INFO */}
          <View style={styles.budgetInfoContainer}>
            <View style={styles.budgetInfo}>
              <Text style={styles.budgetInfoLabel}>Total Budget</Text>
              <Text style={styles.budgetInfoValue}>${totalBudget.toFixed(2)}</Text>
            </View>
            <TouchableOpacity style={styles.updateBudgetButton} onPress={() => setShowBudgetDialog(true)}>
              <Icon name="pencil" size={12} color="#3b82f6" />
              <Text style={styles.updateBudgetButtonText}>Update</Text>
            </TouchableOpacity>
          </View>

          {/* PROGRESS BAR */}
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <Animated.View
                style={[
                  styles.progressBarFill,
                  {
                    width: progressAnimation.interpolate({
                      inputRange: [0, 100],
                      outputRange: ["0%", "100%"],
                    }),
                    backgroundColor: colorMap[status],
                  },
                ]}
              />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLabelText}>$0</Text>
              <Text style={styles.progressLabelText}>Used: ${(totalBudget - remainingBudget).toFixed(2)}</Text>
              <Text style={styles.progressLabelText}>${totalBudget}</Text>
            </View>
          </View>

          {/* WARNING BANNER */}
          {remainingBudget <= 0 ? (
            <View style={styles.warningBanner}>
              <Text style={styles.warningText}>⚠️ Over budget by ${Math.abs(remainingBudget).toFixed(2)}</Text>
            </View>
          ) : (
            isLow && (
              <View style={[styles.warningBanner, styles.cautionBanner]}>
                <Text style={styles.cautionText}>⚠️ Nearing your limit!</Text>
              </View>
            )
          )}

          {/* ACTION BUTTONS */}
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              style={[styles.actionButton, showForm ? styles.actionButtonActive : styles.actionButtonAdd]}
              onPress={() => {
                setShowForm(!showForm)
                if (showCart) setShowCart(false)
              }}
            >
              <Icon name="plus" size={16} color="#fff" />
              <Text style={styles.actionButtonText}>Add Items</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, showCart ? styles.actionButtonActive : styles.actionButtonView]}
              onPress={() => {
                setShowCart(!showCart)
                if (showForm) setShowForm(false)
              }}
            >
              <Icon name="cart-outline" size={16} color="#fff" />
              <Text style={styles.actionButtonText}>
                View Cart {cartItems.length > 0 ? `(${cartItems.length})` : ""}
              </Text>
            </TouchableOpacity>
          </View>

          {/* ADD ITEM FORM */}
          <Animated.View
            style={[
              styles.formContainer,
              {
                maxHeight: formAnimation.interpolate({ inputRange: [0, 1], outputRange: [0, 300] }),
                opacity: formAnimation,
              },
            ]}
          >
            {showForm && (
              <View style={styles.formCard}>
                <View style={styles.formHeader}>
                  <Icon name="plus-box-outline" size={18} color="#3b82f6" />
                  <Text style={styles.formTitle}>Add Item</Text>
                </View>
                <View style={styles.formGroup}>
                  <Text style={styles.formLabel}>Name</Text>
                  <TextInput
                    style={styles.formInput}
                    placeholder="e.g., Apples"
                    value={newItem.name}
                    onChangeText={(t) => setNewItem({ ...newItem, name: t })}
                  />
                </View>
                <View style={styles.formGroup}>
                  <Text style={styles.formLabel}>Price ($)</Text>
                  <TextInput
                    style={styles.formInput}
                    placeholder="0.00"
                    value={newItem.price}
                    onChangeText={(t) => setNewItem({ ...newItem, price: t })}
                    keyboardType="decimal-pad"
                  />
                </View>
                <TouchableOpacity style={styles.addButton} onPress={handleAddItem} disabled={isAdding}>
                  {isAdding ? (
                    <Text style={styles.addButtonText}>Adding…</Text>
                  ) : (
                    <>
                      <Icon name="cart-plus" size={16} color="#fff" />
                      <Text style={styles.addButtonText}>Add to Cart</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </Animated.View>

          {/* CART */}
          <Animated.View
            style={[
              styles.cartContainer,
              {
                maxHeight: cartAnimation.interpolate({ inputRange: [0, 1], outputRange: [0, 500] }),
                opacity: cartAnimation,
              },
            ]}
          >
            {showCart && (
              <View style={styles.cartCard}>
                <View style={styles.cartHeader}>
                  <Icon name="cart-outline" size={18} color="#10b981" />
                  <Text style={styles.cartTitle}>Your Cart</Text>
                </View>
                {cartItems.length === 0 ? (
                  <View style={styles.emptyCart}>
                    <Icon name="cart-off" size={32} color="#9ca3af" />
                    <Text style={styles.emptyCartText}>Your cart is empty</Text>
                  </View>
                ) : (
                  <View style={styles.cartItemsContainer}>
                    {cartItems.map((item) => (
                      <View key={item.id} style={styles.cartItem}>
                        <Text style={styles.cartItemName}>{item.name}</Text>
                        <View style={styles.cartItemActions}>
                          {editingItemId === item.id ? (
                            <>
                              <View style={styles.priceInputContainer}>
                                <Text style={styles.dollarSign}>$</Text>
                                <TextInput
                                  style={styles.priceInput}
                                  value={editingPrice}
                                  onChangeText={setEditingPrice}
                                  keyboardType="decimal-pad"
                                  autoFocus
                                />
                              </View>
                              <TouchableOpacity onPress={() => handleSaveEdit(item.id)}>
                                <Icon name="content-save-outline" size={16} color="#10b981" />
                              </TouchableOpacity>
                              <TouchableOpacity onPress={handleCancelEdit}>
                                <Icon name="close-circle-outline" size={16} color="#6b7280" />
                              </TouchableOpacity>
                            </>
                          ) : (
                            <>
                              <Text style={styles.cartItemPrice}>${item.price.toFixed(2)}</Text>
                              <TouchableOpacity onPress={() => handleEditItem(item.id)}>
                                <Icon name="pencil-outline" size={16} color="#3b82f6" />
                              </TouchableOpacity>
                              <TouchableOpacity onPress={() => handleRemoveItem(item.id)}>
                                <Icon name="trash-can-outline" size={16} color="#ef4444" />
                              </TouchableOpacity>
                            </>
                          )}
                        </View>
                      </View>
                    ))}
                  </View>
                )}
                {cartItems.length > 0 && (
                  <View
                    style={[styles.budgetSummary, { backgroundColor: remainingBudget > 0 ? "#ecfdf5" : "#fef2f2" }]}
                  >
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Subtotal:</Text>
                      <Text style={styles.summaryValue}>${(totalBudget - remainingBudget).toFixed(2)}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabelBold}>Remaining:</Text>
                      <Text style={[styles.summaryValueBold, { color: colorMap[status] }]}>
                        ${remainingBudget.toFixed(2)}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            )}
          </Animated.View>

          {/* CHECKOUT BUTTON */}
          {cartItems.length > 0 && (
            <TouchableOpacity style={styles.checkoutButton}>
              <Icon name="check-circle-outline" size={20} color="#fff" />
              <Text style={styles.checkoutButtonText}>Checkout Now</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      {/* UPDATE BUDGET MODAL */}
      <Modal
        visible={showBudgetDialog}
        transparent
        animationType="fade"
        onRequestClose={() => setShowBudgetDialog(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Icon name="currency-usd" size={18} color="#10b981" />
              <Text style={styles.modalTitle}>Update Budget</Text>
            </View>
            <View style={styles.modalBody}>
              <Text style={styles.modalLabel}>New Budget ($)</Text>
              <View style={styles.budgetInputContainer}>
                <Text style={styles.budgetDollarSign}>$</Text>
                <TextInput
                  style={styles.budgetInput}
                  value={newBudget}
                  onChangeText={setNewBudget}
                  placeholder={totalBudget.toString()}
                  keyboardType="decimal-pad"
                  autoFocus
                />
              </View>
              <Text style={styles.currentBudgetText}>Current: ${totalBudget.toFixed(2)}</Text>
            </View>
            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowBudgetDialog(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.updateButton} onPress={handleUpdateBudget}>
                <Text style={styles.updateButtonText}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const STATUSBAR_HEIGHT = Platform.OS === "ios" ? 44 : StatusBar.currentHeight || 0
const HEADER_HEIGHT = Platform.OS === "ios" ? 44 : 56

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f9ff",
  },
  scrollContainer: {
    flex: 1,
  },
  budgetContent: {
    paddingTop: 16,
  },
  budgetDisplayContainer: { alignItems: "center", marginBottom: 16 },
  budgetCircleOuter: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: "center",
    alignItems: "center",
  },
  budgetCircleInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  budgetAmount: { fontSize: 24, fontWeight: "bold" },
  budgetLabel: { fontSize: 12, color: "#6b7280" },
  budgetInfoContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  budgetInfo: { alignItems: "center" },
  budgetInfoLabel: { fontSize: 12, color: "#6b7280" },
  budgetInfoValue: { fontSize: 18, fontWeight: "bold", color: "#1f2937" },
  updateBudgetButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#dbeafe",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginLeft: 16,
  },
  updateBudgetButtonText: { fontSize: 12, color: "#3b82f6", marginLeft: 4 },
  progressBarContainer: { paddingHorizontal: 16, marginBottom: 24 },
  progressBarBackground: { height: 8, backgroundColor: "#e5e7eb", borderRadius: 4, overflow: "hidden" },
  progressBarFill: { height: "100%" },
  progressLabels: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  progressLabelText: { fontSize: 12, color: "#6b7280" },
  warningBanner: {
    backgroundColor: "#fee2e2",
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 24,
  },
  cautionBanner: { backgroundColor: "#fef3c7", borderColor: "#fde68a" },
  warningText: { color: "#ef4444", fontWeight: "500" },
  cautionText: { color: "#f59e0b", fontWeight: "500" },
  actionButtonsContainer: { flexDirection: "row", paddingHorizontal: 16, marginBottom: 24 },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionButtonAdd: { backgroundColor: "#3b82f6", marginRight: 8 },
  actionButtonView: { backgroundColor: "#10b981", marginLeft: 8 },
  actionButtonActive: { backgroundColor: "#374151" },
  actionButtonText: { color: "#fff", fontWeight: "500", marginLeft: 8 },
  formContainer: { paddingHorizontal: 16, marginBottom: 24, overflow: "hidden" },
  formCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: "#dbeafe",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  formHeader: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  formTitle: { fontSize: 18, fontWeight: "bold", color: "#1f2937", marginLeft: 8 },
  formGroup: { marginBottom: 16 },
  formLabel: { fontSize: 14, fontWeight: "500", color: "#4b5563", marginBottom: 4 },
  formInput: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#10b981",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  addButtonContent: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
  addButtonText: { color: "#fff", fontWeight: "bold", marginLeft: 8 },
  cartContainer: { paddingHorizontal: 16, marginBottom: 24, overflow: "hidden" },
  cartCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: "#d1fae5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cartHeader: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  cartTitle: { fontSize: 18, fontWeight: "bold", color: "#1f2937", marginLeft: 8 },
  emptyCart: { alignItems: "center", paddingVertical: 32 },
  emptyCartText: { fontSize: 16, color: "#6b7280", marginTop: 8 },
  cartItemsContainer: { marginBottom: 16 },
  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#f3f4f6",
  },
  cartItemName: { fontSize: 16, fontWeight: "500", color: "#1f2937" },
  cartItemActions: { flexDirection: "row", alignItems: "center" },
  cartItemPrice: { fontSize: 16, fontWeight: "bold", color: "#10b981", marginRight: 16 },
  priceInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 8,
    marginRight: 8,
  },
  dollarSign: { fontSize: 16, color: "#6b7280" },
  priceInput: { width: 80, paddingVertical: 4, fontSize: 16 },
  budgetSummary: { padding: 16, borderRadius: 8, borderWidth: 2, borderStyle: "dashed" },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  summaryLabel: { fontSize: 14, color: "#4b5563" },
  summaryValue: { fontSize: 14, fontWeight: "500" },
  summaryLabelBold: { fontSize: 16, fontWeight: "500", color: "#1f2937" },
  summaryValueBold: { fontSize: 18, fontWeight: "bold" },
  checkoutButton: {
    backgroundColor: "#10b981",
    borderRadius: 8,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 16,
    marginBottom: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  checkoutButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold", marginLeft: 8 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    width: "100%",
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  modalHeader: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginLeft: 8 },
  modalBody: { marginBottom: 20 },
  modalLabel: { fontSize: 14, fontWeight: "500", color: "#4b5563", marginBottom: 8 },
  budgetInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  budgetDollarSign: { fontSize: 16, color: "#6b7280" },
  budgetInput: { flex: 1, paddingVertical: 10, fontSize: 16, marginLeft: 4 },
  currentBudgetText: { fontSize: 12, color: "#6b7280", marginTop: 4 },
  modalFooter: { flexDirection: "row", justifyContent: "flex-end" },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
    marginRight: 8,
  },
  cancelButtonText: { color: "#4b5563" },
  updateButton: { backgroundColor: "#10b981", paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  updateButtonText: { color: "#fff", fontWeight: "500" },
})

export default BudgetTrackingScreen
