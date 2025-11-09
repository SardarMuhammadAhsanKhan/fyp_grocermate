// src/context/GroceryContext.js
import React, { createContext, useState, useContext, useEffect } from "react";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  serverTimestamp,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
//import { useAuth } from "./AuthContext";

const db = getFirestore();
const GroceryContext = createContext();
export function useGrocery() {
  return useContext(GroceryContext);
}

export function GroceryProvider({ children }) {
  const { currentUser } = useAuth();
  const [categories, setCategories] = useState([]);
  const [shoppingLists, setShoppingLists] = useState([]);
  const [currentList, setCurrentList] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setCategories([]);
      setShoppingLists([]);
      setCurrentList(null);
      setRecommendations([]);
      setLoading(false);
      return;
    }

    const fetchGroceryData = async () => {
      setLoading(true);

      // --- Categories (global) ---
      const catSnap = await getDocs(collection(db, "categories"));
      setCategories(catSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

      // --- User's shopping lists ---
      const listsCol = collection(db, "users", currentUser.uid, "shoppingLists");
      const listsSnap = await getDocs(query(listsCol, orderBy("createdAt", "desc")));
      const listsData = listsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setShoppingLists(listsData);

      // If none, create default
      if (listsData.length === 0) {
        const newList = {
          name: "My Shopping List",
          items: [],
          createdAt: serverTimestamp(),
        };
        const ref = await addDoc(listsCol, newList);
        const full = { id: ref.id, ...newList };
        setShoppingLists([full]);
        setCurrentList(full);
      } else {
        setCurrentList(listsData[0]);
      }

      // --- Recommendations (global) ---
      const recSnap = await getDocs(query(collection(db, "recommendations"), limit(10)));
      setRecommendations(recSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

      setLoading(false);
    };

    fetchGroceryData();
  }, [currentUser]);

  const addItemToList = async (listId, item) => {
    if (!currentUser) throw new Error("No authenticated user");
    const listRef = doc(db, "users", currentUser.uid, "shoppingLists", listId);
    const snap = await getDoc(listRef);
    if (!snap.exists()) throw new Error("List not found");
    const currentItems = snap.data().items || [];
    const newItem = { ...item, id: Date.now().toString(), checked: false };
    const updatedItems = [...currentItems, newItem];
    await updateDoc(listRef, {
      items: updatedItems,
      updatedAt: serverTimestamp(),
    });
    const updatedList = { id: listId, ...snap.data(), items: updatedItems };
    setCurrentList(updatedList);
    setShoppingLists((prev) =>
      prev.map((l) => (l.id === listId ? updatedList : l))
    );
  };

  const toggleItemChecked = async (listId, itemId) => {
    if (!currentUser) throw new Error("No authenticated user");
    const listRef = doc(db, "users", currentUser.uid, "shoppingLists", listId);
    const snap = await getDoc(listRef);
    if (!snap.exists()) throw new Error("List not found");
    const items = snap.data().items || [];
    const updatedItems = items.map((it) =>
      it.id === itemId ? { ...it, checked: !it.checked } : it
    );
    await updateDoc(listRef, {
      items: updatedItems,
      updatedAt: serverTimestamp(),
    });
    const updatedList = { id: listId, ...snap.data(), items: updatedItems };
    setCurrentList(updatedList);
    setShoppingLists((prev) =>
      prev.map((l) => (l.id === listId ? updatedList : l))
    );
  };

  const createShoppingList = async (name) => {
    if (!currentUser) throw new Error("No authenticated user");
    const listsCol = collection(db, "users", currentUser.uid, "shoppingLists");
    const newList = {
      name: name || "New Shopping List",
      items: [],
      createdAt: serverTimestamp(),
    };
    const ref = await addDoc(listsCol, newList);
    const full = { id: ref.id, ...newList };
    setShoppingLists((prev) => [full, ...prev]);
    setCurrentList(full);
    return ref.id;
  };

  const deleteShoppingList = async (listId) => {
    if (!currentUser) throw new Error("No authenticated user");
    await doc(db, "users", currentUser.uid, "shoppingLists", listId).delete();
    setShoppingLists((prev) => prev.filter((l) => l.id !== listId));
    if (currentList?.id === listId) {
      setCurrentList(shoppingLists[1] || null);
    }
  };

  return (
    <GroceryContext.Provider
      value={{
        categories,
        shoppingLists,
        currentList,
        recommendations,
        loading,
        addItemToList,
        toggleItemChecked,
        createShoppingList,
        deleteShoppingList,
        setCurrentList,
      }}
    >
      {children}
    </GroceryContext.Provider>
  );
}
