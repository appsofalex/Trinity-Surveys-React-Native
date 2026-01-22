import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { AnimatedButton } from '../AnimatedButton';

interface OptionSelectionProps {
  selected: string | null;
  onSelect: (value: string) => void;
  options: string[];
}

export const OptionSelection: React.FC<OptionSelectionProps> = ({ selected, onSelect, options }) => {
  return (
    <View style={styles.container}>
      {options.map((option) => (
        <AnimatedButton
          key={option}
          onPress={() => onSelect(option)}
          style={[
            styles.optionButton,
            selected === option && styles.selectedOption
          ]}
        >
          <Text style={[
            styles.optionText,
            selected === option && styles.selectedOptionText
          ]}>{option}</Text>
        </AnimatedButton>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 15,
    width: '100%',
  },
  optionButton: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    // Removed borderWidth and borderColor for cleaner look as requested
  },
  selectedOption: {
    backgroundColor: '#004080', // Deep Blue
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedOptionText: {
    color: '#fff',
    fontWeight: '600',
  },
});
