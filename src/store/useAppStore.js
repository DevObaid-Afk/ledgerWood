import { create } from "zustand";
import {
  accounts,
  categories,
  recurringBills,
  sampleUser,
  savingsGoals,
  transactions,
} from "../data/mockData";
import { loadState, saveState } from "../services/storage";

const persisted = loadState();

const defaultAuth = {
  isAuthenticated: true,
  user: sampleUser,
};

function ensureArray(value, fallback) {
  return Array.isArray(value) ? value : fallback;
}

function ensureAuth(value) {
  if (!value || typeof value !== "object") return defaultAuth;
  return {
    isAuthenticated:
      typeof value.isAuthenticated === "boolean"
        ? value.isAuthenticated
        : defaultAuth.isAuthenticated,
    user:
      value.user && typeof value.user === "object"
        ? { ...sampleUser, ...value.user }
        : sampleUser,
  };
}

function nextTransaction(input, state) {
  return {
    id: `txn_${Date.now()}`,
    ...input,
    amount: Number(input.amount),
    notes: input.notes || "",
    date: input.date || new Date().toISOString().slice(0, 10),
  };
}

export const useAppStore = create((set, get) => ({
  theme: persisted?.theme || "light",
  auth: ensureAuth(persisted?.auth),
  accounts: ensureArray(persisted?.accounts, accounts),
  categories: ensureArray(persisted?.categories, categories),
  transactions: ensureArray(persisted?.transactions, transactions),
  recurringBills: ensureArray(persisted?.recurringBills, recurringBills),
  savingsGoals: ensureArray(persisted?.savingsGoals, savingsGoals),
  modal: null,
  toasts: [],

  sync: () => {
    const {
      theme,
      auth,
      accounts,
      categories,
      transactions,
      recurringBills,
      savingsGoals,
    } = get();
    saveState({
      theme,
      auth,
      accounts,
      categories,
      transactions,
      recurringBills,
      savingsGoals,
    });
  },

  login: ({ email, rememberMe = true }) => {
    set((state) => ({
      auth: {
        isAuthenticated: true,
        user: { ...sampleUser, ...state.auth?.user, email, rememberMe },
      },
    }));
    get().pushToast({
      title: "Welcome back",
      description: "Your workspace is ready.",
    });
    get().sync();
  },

  signup: ({ name, email }) => {
    set((state) => ({
      auth: {
        isAuthenticated: true,
        user: { ...sampleUser, ...state.auth?.user, name, email },
      },
    }));
    get().pushToast({
      title: "Account created",
      description: "Your premium workspace is live.",
    });
    get().sync();
  },

  logout: () => {
    set((state) => ({ auth: { ...state.auth, isAuthenticated: false } }));
    get().sync();
  },

  toggleTheme: () => {
    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" }));
    get().sync();
  },

  updateProfile: (payload) => {
    set((state) => ({
      theme: payload.theme ? payload.theme : state.theme,
      auth: {
        ...state.auth,
        user: { ...sampleUser, ...state.auth?.user, ...payload },
      },
    }));
    get().pushToast({
      title: "Profile updated",
      description: "Your preferences were saved.",
    });
    get().sync();
  },

  addTransaction: (payload) => {
    set((state) => ({
      transactions: [
        nextTransaction(payload, state),
        ...ensureArray(state.transactions, []),
      ],
    }));
    get().pushToast({
      title: "Transaction added",
      description: `${payload.title} has been saved.`,
    });
    get().sync();
  },

  updateTransaction: (id, payload) => {
    set((state) => ({
      transactions: ensureArray(state.transactions, []).map((item) =>
        item.id === id
          ? { ...item, ...payload, amount: Number(payload.amount) }
          : item,
      ),
    }));
    get().pushToast({
      title: "Transaction updated",
      description: "Changes were saved successfully.",
    });
    get().sync();
  },

  deleteTransaction: (id) => {
    set((state) => ({
      transactions: ensureArray(state.transactions, []).filter(
        (item) => item.id !== id,
      ),
      modal: null,
    }));
    get().pushToast({
      title: "Transaction deleted",
      description: "The record has been removed.",
    });
    get().sync();
  },

  addCategory: (payload) => {
    set((state) => ({
      categories: [
        ...ensureArray(state.categories, []),
        { id: `cat_${Date.now()}`, spent: 0, color: "#b07a52", ...payload },
      ],
    }));
    get().sync();
  },

  openModal: (modal) => set({ modal }),
  closeModal: () => set({ modal: null }),

  pushToast: (toast) => {
    const id = `toast_${Date.now()}`;
    set((state) => ({ toasts: [...state.toasts, { id, ...toast }] }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((item) => item.id !== id),
      }));
    }, 3500);
  },

  exportCsv: () => {
    const rows = ensureArray(get().transactions, []);
    const header = ["Title", "Type", "Amount", "Category", "Account", "Date"];
    const content = [
      header.join(","),
      ...rows.map((row) =>
        [
          row.title,
          row.type,
          row.amount,
          row.category,
          row.account,
          row.date,
        ].join(","),
      ),
    ].join("\n");
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ledgerwood-transactions.csv";
    link.click();
    get().pushToast({
      title: "CSV exported",
      description: "Your transactions are downloading.",
    });
  },

  importSampleData: () => {
    set({ transactions, categories, accounts });
    get().pushToast({
      title: "Sample data restored",
      description: "Fresh demo data has been imported.",
    });
    get().sync();
  },
}));
