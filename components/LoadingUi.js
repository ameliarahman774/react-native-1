import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native';

export default function LoadingUi({ visible }) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={() => {}}
      statusBarTranslucent
      transparent
      visible={visible}
    >
      <View style={styles.overlay} accessibilityViewIsModal>
        <View style={styles.box}>
          <ActivityIndicator size="large" color="#1F41BB" accessibilityLabel="Memuat" />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  box: {
    height: 80,
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
});
