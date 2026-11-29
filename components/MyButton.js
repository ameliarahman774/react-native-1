import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function MyButton({ btnType = 'Primary', text, action, disabled = false, style }) {
  const isPrimary = btnType === 'Primary';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isPrimary ? styles.buttonPrimary : styles.buttonSecondary,
        disabled && styles.disabled,
        style,
      ]}
      onPress={action}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, isPrimary ? styles.textPrimary : styles.textSecondary]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 60,
    borderRadius: 10,
    justifyContent: 'center',
    flex: 1,
  },
  buttonPrimary: {
    backgroundColor: '#1F41BB',
  },
  buttonSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  disabled: {
    opacity: 0.55,
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
  },
  textPrimary: {
    color: '#FFFFFF',
  },
  textSecondary: {
    color: '#0A0A0A',
  },
});
