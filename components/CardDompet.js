import { Platform, StyleSheet, Text, View } from 'react-native';
import { DEFAULT_CARD_THEME, resolveCardTheme } from '../constants/cardThemes';

export const formatRupiah = (value) =>
  'Rp ' + Number(value || 0).toLocaleString('id-ID', { maximumFractionDigits: 0 });

const monoFont = Platform.select({ ios: 'Menlo', default: 'monospace' });

export default function CardDompet({
  saldo = 0,
  namaDompet = 'Dompet Utama',
  nomorKartu = '9021',
  validThru = '12/29',
  brand = 'PAYNEX E-WALLET',
  theme = DEFAULT_CARD_THEME,
  accentColor = '#FFFFFF',
  style,
}) {
  const resolvedTheme = resolveCardTheme(theme);
  const accent = { color: accentColor };

  return (
    <View style={[styles.card, { backgroundColor: resolvedTheme.color }, style]}>
      <View style={[styles.glowOne, { backgroundColor: resolvedTheme.gradient[0] }]} />
      <View style={[styles.glowTwo, { backgroundColor: resolvedTheme.gradient[2] }]} />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.chip}>
            <View style={styles.chipLine} />
            <View style={styles.chipLine} />
          </View>
          <View style={[styles.contactless, { borderColor: accentColor }]}>
            <View style={[styles.contactlessInner, { borderColor: accentColor }]} />
          </View>
        </View>

        <View style={styles.brandBadge}>
          <View style={[styles.brandDot, { backgroundColor: accentColor }]} />
          <Text style={[styles.brandText, accent]}>{brand}</Text>
        </View>
      </View>

      <View style={styles.balanceWrap}>
        <Text style={styles.label}>SALDO TERSEDIA</Text>
        <Text style={[styles.balance, accent]}>{formatRupiah(saldo)}</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerLeft}>
          <Text style={styles.label}>NAMA DOMPET</Text>
          <Text style={[styles.walletName, accent]} numberOfLines={1}>
            {namaDompet}
          </Text>
        </View>
        <View style={styles.footerRight}>
          <Text style={[styles.cardNumber, { color: accentColor }]}>•••• {nomorKartu}</Text>
          <Text style={styles.validThru}>VALID THRU {validThru}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 22,
    overflow: 'hidden',
    shadowColor: '#0F1222',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  glowOne: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    right: -70,
    top: -90,
    opacity: 0.55,
  },
  glowTwo: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    left: -90,
    bottom: -130,
    opacity: 0.45,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chip: {
    width: 32,
    height: 22,
    borderRadius: 5,
    backgroundColor: '#D9B44A',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
  },
  chipLine: {
    width: 14,
    height: 1.5,
    borderRadius: 1,
    backgroundColor: 'rgba(120,90,20,0.6)',
  },
  contactless: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.85,
  },
  contactlessInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(15,14,40,0.45)',
  },
  brandDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  brandText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  balanceWrap: {
    marginTop: 12,
  },
  label: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  balance: {
    fontSize: 30,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 36,
  },
  footerLeft: {
    flex: 1,
    paddingRight: 12,
  },
  walletName: {
    fontSize: 18,
    fontWeight: '700',
  },
  footerRight: {
    alignItems: 'flex-end',
  },
  cardNumber: {
    fontFamily: monoFont,
    fontSize: 12,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  validThru: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
