import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const TYPE_CONFIG = {
  'cash-in': {
    title: 'Cash-In',
    subtitle: 'Masuk / Top Up',
    iconName: 'plus-circle',
    iconColor: '#245436',
    iconBgColor: '#D3E6E3',
    subtitleColor: '#2D5A3A',
  },
  'cash-out': {
    title: 'Cash-Out',
    subtitle: 'Keluar / Tarik',
    iconName: 'arrow-up-circle',
    iconColor: '#A81818',
    iconBgColor: '#FDECEE',
    subtitleColor: '#A81818',
  },
};

export default function ActionButton({ type = 'cash-in', title, subtitle, onPress, style }) {
  const config = TYPE_CONFIG[type] || TYPE_CONFIG['cash-in'];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
    >
      <View style={[styles.iconWrap, { backgroundColor: config.iconBgColor }]}>
        <Feather name={config.iconName} size={24} color={config.iconColor} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title || config.title}</Text>
        <Text style={[styles.subtitle, { color: config.subtitleColor }]} numberOfLines={1}>
          {subtitle || config.subtitle}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F6FD',
    borderRadius: 12,
    padding: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  pressed: {
    opacity: 0.75,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#141A33',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
});
