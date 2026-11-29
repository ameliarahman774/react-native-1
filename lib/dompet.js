import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';

export function normalizeWallet(row) {
  return {
    id: row.id,
    name: row.name || 'Dompet Utama',
    balance: Number(row.balance) || 0,
    cardbackground: row.cardbackground || row.cardBackground || 'indigo',
    cardcolor: row.cardcolor || row.cardColor || '#FFFFFF',
    user_id: row.user_id || row.userId || null,
    created_at: row.created_at || null,
  };
}

export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) return null;
  return data?.user || null;
}

export async function fetchWallets() {
  const user = await getCurrentUser();
  const { data, error } = await supabase
    .from('dompet')
    .select('*')
    .order('id', { ascending: false });

  if (error) throw error;

  const wallets = (data || []).map(normalizeWallet);
  if (!user?.id) return wallets;

  // Tampilkan dompet milik user yang login, plus data lama yang belum punya user_id.
  return wallets.filter((wallet) => !wallet.user_id || wallet.user_id === user.id);
}

export async function createWallet({ name, balance, theme, accent }) {
  const user = await getCurrentUser();
  const payload = {
    name: name.trim(),
    balance: Number(balance) || 0,
    cardbackground: theme.id,
    cardcolor: accent.color,
  };

  if (user?.id) payload.user_id = user.id;

  const { data, error } = await supabase.from('dompet').insert([payload]).select();
  if (!error) return normalizeWallet(data[0]);

  const message = error.message || '';
  const looksLikeColumnMismatch = /cardbackground|cardcolor|user_id|column|schema cache/i.test(message);
  if (!looksLikeColumnMismatch) throw error;

  // Fallback untuk tabel lama yang memakai nama kolom camelCase.
  const legacyPayload = {
    name: name.trim(),
    balance: Number(balance) || 0,
    cardBackground: theme.color,
    cardColor: accent.color,
  };
  const legacy = await supabase.from('dompet').insert([legacyPayload]).select();
  if (legacy.error) throw legacy.error;
  return normalizeWallet(legacy.data[0]);
}

export async function updateWalletBalance(walletId, balance) {
  const { data, error } = await supabase
    .from('dompet')
    .update({ balance: Number(balance) || 0 })
    .eq('id', walletId)
    .select();

  if (error) throw error;
  return normalizeWallet(data[0]);
}

const transactionKey = (userKey) => `dompet-transactions:${userKey || 'guest'}`;

export async function loadTransactions(userKey) {
  try {
    const raw = await AsyncStorage.getItem(transactionKey(userKey));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveTransaction(userKey, transaction) {
  const current = await loadTransactions(userKey);
  const next = [transaction, ...current].slice(0, 30);
  await AsyncStorage.setItem(transactionKey(userKey), JSON.stringify(next));
  return next;
}

export function formatTransactionDate(date = new Date()) {
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
