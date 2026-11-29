import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  ActionButton,
  CardDompet,
  Chip,
  formatRupiah,
  LoadingUi,
  MyButton,
  MyTextInput,
  TransactionList,
} from '../components';
import { DEFAULT_CARD_ACCENT, DEFAULT_CARD_THEME, resolveCardTheme } from '../constants/cardThemes';
import {
  fetchWallets,
  formatTransactionDate,
  getCurrentUser,
  loadTransactions,
  saveTransaction,
  updateWalletBalance,
} from '../lib/dompet';

export default function MainScreen({ navigation, route }) {
  const { width } = useWindowDimensions();
  const [user, setUser] = useState(null);
  const [wallets, setWallets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showAllTransactions, setShowAllTransactions] = useState(false);
  const [selectedWalletId, setSelectedWalletId] = useState(null);
  const [transactionModal, setTransactionModal] = useState({ visible: false, type: 'in' });
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [savingTransaction, setSavingTransaction] = useState(false);

  const cardWidth = width * 0.7;
  const cardGap = 12;
  const displayName = route?.params?.name || user?.user_metadata?.name || 'Amelia Rahman';
  const userKey = user?.id || user?.email || 'guest';

  const totalBalance = useMemo(
    () => wallets.reduce((sum, wallet) => sum + (Number(wallet.balance) || 0), 0),
    [wallets]
  );

  const selectedWallet = useMemo(
    () => wallets.find((wallet) => wallet.id === selectedWalletId) || wallets[0] || null,
    [selectedWalletId, wallets]
  );

  const visibleTransactions = showAllTransactions ? transactions : transactions.slice(0, 5);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const currentUser = await getCurrentUser();
      setUser(currentUser);

      const walletData = await fetchWallets();
      setWallets(walletData);
      setSelectedWalletId((previousId) =>
        walletData.some((wallet) => wallet.id === previousId)
          ? previousId
          : walletData[0]?.id || null
      );

      const transactionData = await loadTransactions(currentUser?.id || currentUser?.email);
      setTransactions(transactionData);
    } catch (error) {
      console.log('Error saat load data:', error);
      Alert.alert('Error', error.message || 'Gagal memuat data dompet');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const openTransaction = (type) => {
    if (!wallets.length) {
      Alert.alert('Belum ada dompet', 'Tambah dompet dulu sebelum Cash-In atau Cash-Out.', [
        { text: 'Batal', style: 'cancel' },
        { text: 'Tambah Dompet', onPress: () => navigation.navigate('Dompet') },
      ]);
      return;
    }

    setAmount('');
    setNote('');
    setSelectedWalletId((previousId) => previousId || wallets[0].id);
    setTransactionModal({ visible: true, type });
  };

  const closeTransaction = () => {
    if (savingTransaction) return;
    setTransactionModal((current) => ({ ...current, visible: false }));
  };

  const submitTransaction = async () => {
    const amountNumber = Number(amount.replace(/[^0-9]/g, '')) || 0;
    const type = transactionModal.type;

    if (!selectedWallet) {
      Alert.alert('Error', 'Pilih dompet dulu');
      return;
    }
    if (amountNumber <= 0) {
      Alert.alert('Error', 'Nominal wajib lebih dari 0');
      return;
    }
    if (type === 'out' && amountNumber > selectedWallet.balance) {
      Alert.alert('Error', 'Saldo dompet tidak cukup');
      return;
    }

    try {
      setSavingTransaction(true);
      const newBalance =
        type === 'in' ? selectedWallet.balance + amountNumber : selectedWallet.balance - amountNumber;

      await updateWalletBalance(selectedWallet.id, newBalance);

      const transaction = {
        id: `${Date.now()}`,
        title: note.trim() || (type === 'in' ? 'Top Up Dompet' : 'Tarik Saldo'),
        walletName: selectedWallet.name,
        date: formatTransactionDate(),
        amount: amountNumber,
        type,
        status: 'Berhasil',
      };
      const nextTransactions = await saveTransaction(userKey, transaction);
      setTransactions(nextTransactions);
      setTransactionModal((current) => ({ ...current, visible: false }));
      await loadData();
    } catch (error) {
      Alert.alert('Error', error.message || 'Gagal menyimpan transaksi');
    } finally {
      setSavingTransaction(false);
    }
  };

  return (
    <View style={styles.screen}>
      <LoadingUi visible={loading || savingTransaction} />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Home</Text>
          <Text style={styles.headerSubtitle}>Halo, {displayName}</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Profile')}
          style={styles.profileButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Image source={require('../assets/profile.jpg')} style={styles.profileImage} />
        </TouchableOpacity>
      </View>

      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.content}
      >
        <CardDompet
          saldo={totalBalance}
          namaDompet="TOTAL SALDO TERGABUNG"
          nomorKartu="T001"
          theme={DEFAULT_CARD_THEME}
          accentColor={DEFAULT_CARD_ACCENT.color}
        />

        <View style={styles.actionRow}>
          <ActionButton type="cash-in" onPress={() => openTransaction('in')} />
          <ActionButton type="cash-out" onPress={() => openTransaction('out')} />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Dompet Saya</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Dompet')}>
            <Text style={styles.sectionAction}>+ Tambah</Text>
          </TouchableOpacity>
        </View>

        {wallets.length ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={cardWidth + cardGap}
            decelerationRate="fast"
            contentContainerStyle={styles.walletList}
          >
            {wallets.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                onPress={() => setSelectedWalletId(item.id)}
                style={{ width: cardWidth }}
              >
                <CardDompet
                  saldo={Number(item.balance) || 0}
                  namaDompet={item.name}
                  nomorKartu={String(item.id ?? '').slice(-4).padStart(4, '0')}
                  theme={resolveCardTheme(item.cardbackground)}
                  accentColor={item.cardcolor || DEFAULT_CARD_ACCENT.color}
                  style={item.id === selectedWallet?.id ? styles.selectedCard : undefined}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.emptyBox}>
            <MaterialCommunityIcons name="wallet-outline" size={34} color="#1F41BB" />
            <Text style={styles.emptyTitle}>Belum ada dompet</Text>
            <Text style={styles.emptyText}>Tambah dompet pertama kamu untuk mulai mencatat saldo.</Text>
            <TouchableOpacity style={styles.emptyButton} onPress={() => navigation.navigate('Dompet')}>
              <Text style={styles.emptyButtonText}>+ Tambah Dompet</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Transaksi Terakhir</Text>
          {transactions.length > 5 ? (
            <TouchableOpacity onPress={() => setShowAllTransactions((value) => !value)}>
              <Text style={styles.sectionAction}>{showAllTransactions ? 'Tutup' : 'Lihat Semua'}</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {visibleTransactions.length ? (
          <View style={styles.transactionList}>
            {visibleTransactions.map((item) => (
              <TransactionList
                key={item.id}
                title={item.title}
                walletName={item.walletName}
                date={item.date}
                amount={item.amount}
                type={item.type}
                status={item.status}
                onPress={() =>
                  Alert.alert(
                    item.title,
                    `${item.walletName}\n${item.date}\n${item.type === 'in' ? '+' : '-'}${formatRupiah(item.amount)}`
                  )
                }
              />
            ))}
          </View>
        ) : (
          <View style={styles.emptyTransaction}>
            <Text style={styles.emptyTitle}>Belum ada transaksi</Text>
            <Text style={styles.emptyText}>Cash-In dan Cash-Out yang kamu lakukan akan muncul di sini.</Text>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={transactionModal.visible}
        transparent
        animationType="slide"
        onRequestClose={closeTransaction}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>
              {transactionModal.type === 'in' ? 'Cash-In' : 'Cash-Out'}
            </Text>
            <Text style={styles.modalSubtitle}>
              {transactionModal.type === 'in' ? 'Masuk / Top Up saldo dompet' : 'Keluar / Tarik saldo dompet'}
            </Text>

            <Text style={styles.modalLabel}>Pilih Dompet</Text>
            <View style={styles.walletChips}>
              {wallets.map((wallet) => (
                <Chip
                  key={wallet.id}
                  label={wallet.name}
                  selected={wallet.id === selectedWallet?.id}
                  onPress={() => setSelectedWalletId(wallet.id)}
                />
              ))}
            </View>

            <Text style={styles.modalLabel}>Nominal</Text>
            <MyTextInput
              value={amount}
              onChangeText={(text) => setAmount(text.replace(/[^0-9]/g, ''))}
              placeholder="0"
              keyboardType="numeric"
            />
            <Text style={styles.modalHelper}>
              {formatRupiah(Number(amount) || 0)}
              {selectedWallet ? ` • Saldo saat ini ${formatRupiah(selectedWallet.balance)}` : ''}
            </Text>

            <Text style={styles.modalLabel}>Catatan</Text>
            <MyTextInput
              value={note}
              onChangeText={setNote}
              placeholder={transactionModal.type === 'in' ? 'Contoh: Top up' : 'Contoh: Beli token listrik'}
            />

            <View style={styles.modalActions}>
              <MyButton text="Batal" btnType="Secondary" action={closeTransaction} disabled={savingTransaction} />
              <MyButton text="Simpan" btnType="Primary" action={submitTransaction} disabled={savingTransaction} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0A0A0A',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#626262',
    marginTop: 2,
  },
  profileButton: {
    marginRight: 2,
  },
  profileImage: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  content: {
    padding: 8,
    paddingBottom: 32,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#131B2E',
    fontWeight: '600',
  },
  sectionAction: {
    color: '#3525CD',
    fontWeight: '600',
  },
  walletList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#1F41BB',
  },
  emptyBox: {
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#C7D2FE',
    borderRadius: 16,
    padding: 22,
    backgroundColor: '#F8FAFF',
  },
  emptyTransaction: {
    borderRadius: 16,
    padding: 18,
    backgroundColor: '#F3F6FD',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#141A33',
    marginTop: 8,
  },
  emptyText: {
    fontSize: 13,
    color: '#626262',
    textAlign: 'center',
    marginTop: 6,
  },
  emptyButton: {
    marginTop: 14,
    backgroundColor: '#1F41BB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  transactionList: {
    gap: 12,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 28,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0A0A0A',
  },
  modalSubtitle: {
    fontSize: 13,
    color: '#626262',
    marginTop: 4,
    marginBottom: 18,
  },
  modalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0A0A0A',
    marginBottom: 8,
  },
  walletChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  modalHelper: {
    fontSize: 13,
    color: '#626262',
    marginTop: -8,
    marginBottom: 15,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
});
