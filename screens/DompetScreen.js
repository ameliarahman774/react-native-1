import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  CardColorPicker,
  CardDompet,
  Chip,
  formatRupiah,
  LoadingUi,
  MyButton,
  MyTextInput,
} from '../components';
import { CARD_ACCENTS, DEFAULT_CARD_ACCENT, DEFAULT_CARD_THEME } from '../constants/cardThemes';
import { createWallet } from '../lib/dompet';

export default function DompetScreen({ navigation }) {
  const [namaDompet, setNamaDompet] = useState('');
  const [saldoAwal, setSaldoAwal] = useState('');
  const [theme, setTheme] = useState(DEFAULT_CARD_THEME);
  const [accent, setAccent] = useState(DEFAULT_CARD_ACCENT);
  const [loading, setLoading] = useState(false);

  const onChangeSaldo = (text) => {
    setSaldoAwal(text.replace(/[^0-9]/g, ''));
  };

  const onSimpanDompet = async () => {
    try {
      setLoading(true);
      if (namaDompet.trim().length < 1) {
        throw new Error('Nama dompet wajib diisi');
      }

      await createWallet({
        name: namaDompet,
        balance: Number(saldoAwal) || 0,
        theme,
        accent,
      });

      Alert.alert('Sukses', 'Dompet berhasil disimpan', [
        { text: 'OK', onPress: () => navigation.navigate('Main') },
      ]);
    } catch (error) {
      console.error('Error saat menyimpan dompet:', error);
      Alert.alert('Error', error.message || 'Terjadi kesalahan saat menyimpan dompet');
    } finally {
      setLoading(false);
    }
  };

  const onBatal = () => {
    if (navigation.canGoBack()) navigation.goBack();
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <CardDompet
        saldo={Number(saldoAwal) || 0}
        namaDompet={namaDompet.trim() || 'Dompet Utama'}
        nomorKartu="9021"
        validThru="12/29"
        theme={theme}
        accentColor={accent.color}
      />
      <LoadingUi visible={loading} />

      <View style={styles.form}>
        <Text style={styles.label}>Nama Dompet</Text>
        <MyTextInput
          value={namaDompet}
          onChangeText={setNamaDompet}
          placeholder="Contoh: Dompet Utama"
        />

        <Text style={styles.label}>Saldo Awal</Text>
        <MyTextInput
          value={saldoAwal}
          onChangeText={onChangeSaldo}
          placeholder="0"
          keyboardType="numeric"
        />
        <Text style={styles.helper}>{formatRupiah(Number(saldoAwal) || 0)}</Text>

        <CardColorPicker value={theme.id} onChange={setTheme} />

        <View style={styles.accentWrap}>
          <View style={styles.accentHeader}>
            <Text style={styles.labelNoMargin}>Warna Huruf & Aksen</Text>
            <Text style={styles.accentName}>{accent.fullName}</Text>
          </View>
          <View style={styles.accentRow}>
            {CARD_ACCENTS.map((item) => (
              <Chip
                key={item.id}
                label={item.name}
                dotColor={item.color}
                selected={item.id === accent.id}
                onPress={() => setAccent(item)}
                style={styles.accentChip}
              />
            ))}
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <MyButton text="Simpan Dompet" btnType="Primary" action={onSimpanDompet} disabled={loading} />
        <MyButton text="Batal" btnType="Secondary" action={onBatal} disabled={loading} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  form: {
    marginTop: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0A0A0A',
    marginBottom: 8,
  },
  labelNoMargin: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0A0A0A',
  },
  helper: {
    fontSize: 13,
    color: '#626262',
    marginTop: -8,
    marginBottom: 15,
  },
  accentWrap: {
    marginBottom: 15,
  },
  accentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  accentName: {
    fontSize: 13,
    color: '#626262',
  },
  accentRow: {
    flexDirection: 'row',
    gap: 8,
  },
  accentChip: {
    flex: 1,
  },
  actions: {
    flexDirection: 'column',
    gap: 8,
    marginTop: 16,
  },
});
