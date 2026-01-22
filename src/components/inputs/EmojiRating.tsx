import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { AnimatedButton } from '../AnimatedButton';

interface EmojiRatingProps {
  selected: number | null;
  onSelect: (value: number) => void;
}

const EMOJIS = [
  { value: 1, label: 'Bad', icon: '😢' },
  { value: 2, label: 'Fine', icon: '😐' },
  { value: 3, label: 'Good', icon: '🙂' },
  { value: 4, label: 'Amazing', icon: '🤩' },
];

export const EmojiRating: React.FC<EmojiRatingProps> = ({ selected, onSelect }) => {
  return (
    <View style={styles.container}>
      {EMOJIS.map((item) => (
        <AnimatedButton
          key={item.value}
          onPress={() => onSelect(item.value)}
          style={[
            styles.item,
            selected === item.value && styles.selectedItem
          ]}
        >
          <Text style={styles.emoji}>{item.icon}</Text>
          <Text style={[styles.label, selected === item.value && styles.selectedLabel]}>{item.label}</Text>
        </AnimatedButton>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 12,
    flexWrap: 'wrap',
  },
  item: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    minWidth: 70,
    // Removed border
  },
  selectedItem: {
    backgroundColor: '#004080', // Deep Blue selection like OptionSelection
  },
  emoji: {
    fontSize: 32,
    marginBottom: 5,
  },
  label: {
    fontSize: 12,
    color: '#333',
  },
  selectedLabel: {
      color: '#fff', // White text on blue background
      fontWeight: 'bold',
  }
});
