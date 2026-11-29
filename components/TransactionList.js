import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const formatCurrency = (amount, type) => {
  if (typeof amount === 'string') {
    return amount.startsWith('+') || amount.startsWith('-')
      ? amount
      : `${type === 'in' ? '+' : '-'}${amount}`;
  }

  const formatted = 'Rp ' + Number(amount || 0).toLocaleString('id-ID', { maximumFractionDigits: 0 });
  return `${type === 'in' ? '+' : '-'}${formatted}`;
};

export default function TransactionList({
  title,
  walletName,
  date,
  amount,
  type = 'in',
  status = 'Berhasil',
  onPress,
  style,
}) {
  const isIncome = type === 'in';
  const iconBgColor = isIncome ? '#D3E6E3' : '#FDECEE';
  const iconColor = isIncome ? '#245436' : '#A81818';
  const amountColor = isIncome ? '#245436' : '#A81818';
  const iconName = isIncome ? 'arrow-down-left' : 'arrow-up-right';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && styles.pressed, style]}
    >
      <View style={[styles.iconWrap, { backgroundColor: iconBgColor }]}>
        <Feather name={iconName} size={22} color={iconColor} />
      </View>

      <View style={styles.middle}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.metaRow}>
          {walletName ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText} numberOfLines={1}>
                {walletName}
              </Text>
            </View>
          ) : null}
          {walletName ? <Text style={styles.dot}>•</Text> : null}
          <Text style={styles.date} numberOfLines={1}>
            {date}
          </Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={[styles.amount, { color: amountColor }]}>{formatCurrency(amount, type)}</Text>
        {status ? <Text style={styles.status}>{status}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3F6FD',
    borderRadius: 16,
    padding: 14,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  pressed: {
    opacity: 0.75,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: {
    flex: 1,
    minWidth: 0,
    paddingRight: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#141A33',
    letterSpacing: -0.3,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
    flexWrap: 'wrap',
  },
  badge: {
    backgroundColor: '#E4E8F7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#303B58',
  },
  dot: {
    fontSize: 10,
    color: '#6B7280',
  },
  date: {
    fontSize: 12,
    color: '#4A5568',
  },
  right: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
    color: '#245436',
    marginTop: 2,
  },
});
