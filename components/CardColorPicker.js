import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CARD_THEMES } from '../constants/cardThemes';

export default function CardColorPicker({
  value,
  onChange,
  themes = CARD_THEMES,
  label = 'Pilihan Desain Kartu',
}) {
  const selected = themes.find((theme) => theme.id === value);

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        {selected ? <Text style={styles.selectedName}>{selected.name}</Text> : null}
      </View>

      <View style={styles.row}>
        {themes.map((theme) => {
          const isSelected = theme.id === value;
          return (
            <Pressable
              key={theme.id}
              onPress={() => onChange(theme)}
              accessibilityRole="radio"
              accessibilityLabel={theme.name}
              accessibilityState={{ selected: isSelected }}
              style={[
                styles.swatch,
                {
                  backgroundColor: theme.color,
                  borderColor: isSelected ? '#1F41BB' : 'transparent',
                },
                isSelected && styles.swatchSelected,
              ]}
            >
              <View style={[styles.swatchGlow, { backgroundColor: theme.gradient[0] }]} />
              {isSelected ? <Text style={styles.check}>✓</Text> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0A0A0A',
  },
  selectedName: {
    fontSize: 13,
    color: '#626262',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  swatch: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  swatchSelected: {
    shadowColor: '#1F41BB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  swatchGlow: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    right: -18,
    top: -20,
    opacity: 0.55,
  },
  check: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
