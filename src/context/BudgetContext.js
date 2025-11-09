// src/context/BudgetContext.js
import React, { createContext, useState, useContext, useEffect } from "react";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  addDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
//import { useAuth } from "./AuthContext";

const db = getFirestore();
const BudgetContext = createContext();
export function useBudget() {
  return useContext(BudgetContext);
}

export function BudgetProvider({ children }) {
  const { currentUser } = useAuth();
  const [budget, setBudget] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setBudget(null);
      setExpenses([]);
      setLoading(false);
      return;
    }

    const fetchBudgetData = async () => {
      setLoading(true);

      // --- Budget document ---
      const budgetRef = doc(db, "users", currentUser.uid, "budgets", "current");
      const budgetSnap = await getDoc(budgetRef);
      if (budgetSnap.exists()) {
        setBudget(budgetSnap.data());
      } else {
        const defaultBudget = {
          amount: 100,
          period: "weekly",
          createdAt: serverTimestamp(),
        };
        await setDoc(budgetRef, defaultBudget);
        setBudget(defaultBudget);
      }

      // --- Expenses collection ---
      const expCol = collection(db, "users", currentUser.uid, "expenses");
      const expSnap = await getDocs(expCol);
      const expData = expSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setExpenses(expData);

      setLoading(false);
    };

    fetchBudgetData();
  }, [currentUser]);

  const addExpense = async ({ description, amount, category }) => {
    if (!currentUser) throw new Error("No authenticated user");
    const newExpense = {
      description,
      amount,
      category,
      date: serverTimestamp(),
    };
    const expCol = collection(db, "users", currentUser.uid, "expenses");
    const ref = await addDoc(expCol, newExpense);
    // update local state immediately
    setExpenses((prev) => [{ id: ref.id, ...newExpense, date: new Date() }, ...prev]);
    return ref.id;
  };

  const updateBudgetAmount = async (newAmount) => {
    if (!currentUser) throw new Error("No authenticated user");
    const budgetRef = doc(db, "users", currentUser.uid, "budgets", "current");
    await updateDoc(budgetRef, {
      amount: newAmount,
      updatedAt: serverTimestamp(),
    });
    setBudget((prev) => ({ ...prev, amount: newAmount }));
  };

  const deleteExpense = async (expenseId) => {
    if (!currentUser) throw new Error("No authenticated user");
    const expRef = doc(db, "users", currentUser.uid, "expenses", expenseId);
    await updateDoc(expRef, { deleted: true });
    setExpenses((prev) => prev.filter((e) => e.id !== expenseId));
  };

  const getTotalSpending = () =>
    expenses.reduce((sum, e) => sum + (e.amount || 0), 0);

  const getSpendingByCategory = () => {
    return expenses.reduce((acc, e) => {
      const cat = e.category || "Uncategorized";
      acc[cat] = (acc[cat] || 0) + (e.amount || 0);
      return acc;
    }, {});
  };

  return (
    <BudgetContext.Provider
      value={{
        budget,
        expenses,
        loading,
        addExpense,
        updateBudgetAmount,
        deleteExpense,
        getTotalSpending,
        getSpendingByCategory,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}
