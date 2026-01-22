import React from 'react';
import { View, StyleSheet } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { AnimatedButton } from '../AnimatedButton';

interface StarRatingProps {
  rating: number;
  onRate: (rating: number) => void;
}

export const StarRating: React.FC<StarRatingProps> = ({ rating, onRate }) => {
  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((star) => (
        <AnimatedButton key={star} onPress={() => onRate(star)} style={styles.starButton}>
          <FontAwesome
            name={star <= rating ? 'star' : 'star-o'}
            size={40}
            color={star <= rating ? "#004080" : "#C0C0C0"}
          />
        </AnimatedButton>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  starButton: {
    padding: 5,
  }
});
