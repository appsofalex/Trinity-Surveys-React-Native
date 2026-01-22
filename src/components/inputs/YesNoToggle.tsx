import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { AnimatedButton } from '../AnimatedButton';

interface YesNoToggleProps {
  value: boolean | null; // true for Yes, false for No
  onToggle: (value: boolean) => void;
}

export const YesNoToggle: React.FC<YesNoToggleProps> = ({ value, onToggle }) => {
  return (
    <View style={styles.container}>
      <AnimatedButton
        onPress={() => onToggle(true)}
        style={[
          styles.button,
          value === true && styles.selectedYes
        ]}
      >
        <Text style={styles.emoji}>👍</Text>
        <Text style={[styles.text, value === true && styles.selectedText]}>Yes</Text>
      </AnimatedButton>
      
      <AnimatedButton
        onPress={() => onToggle(false)}
        style={[
          styles.button,
          value === false && styles.selectedNo
        ]}
      >
        <Text style={styles.emoji}>👎</Text>
        <Text style={[styles.text, value === false && styles.selectedText]}>No</Text>
      </AnimatedButton>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  button: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
    // Removed borderWidth and borderColor
  },
  selectedYes: {
    backgroundColor: '#004080', 
  },
  selectedNo: {
    backgroundColor: '#666', 
  },
  emoji: {
      fontSize: 40,
      marginBottom: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});
