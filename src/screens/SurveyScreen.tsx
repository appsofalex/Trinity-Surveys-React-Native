import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, Dimensions, SafeAreaView, Platform } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { SlideTransition } from '../components/SlideTransition';
import { StarRating } from '../components/inputs/StarRating';
import { EmojiRating } from '../components/inputs/EmojiRating';
import { OptionSelection } from '../components/inputs/OptionSelection';
import { YesNoToggle } from '../components/inputs/YesNoToggle';
import { AnimatedButton } from '../components/AnimatedButton';
import { QUESTIONS, QuestionType } from '../constants/questions';
import { saveResponse } from '../services/database';

export const SurveyScreen = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [isExiting, setIsExiting] = useState(false);

  const handleAnswer = (value: any) => {
    setAnswers((prev: any) => ({ ...prev, [QUESTIONS[currentStep].id]: value }));
    
    // Auto advance for non-text inputs
    if (QUESTIONS[currentStep].type !== QuestionType.TEXT_INPUT) {
       // Small delay to let the user see the selection
       setTimeout(() => {
           triggerNext();
       }, 300);
    }
  };
  
  const triggerNext = () => {
      setIsExiting(true);
  };
  
  const handleNextStep = () => {
      if (currentStep < QUESTIONS.length - 1) {
          setCurrentStep(currentStep + 1);
          setIsExiting(false);
      } else {
          handleSubmit();
      }
  };

  const handleBackStep = () => {
      if (currentStep > 0) {
          setCurrentStep(currentStep - 1);
          setIsExiting(false);
      }
  };

  const handleSubmit = async () => {
    try {
        // Map answers to DB schema
        const responseData = {
            timestamp: Date.now(),
            // Q1: durability_rating (int)
            durability_rating: answers['durability_rating'] || 0,
            
            // Q2: event_experience (int)
            event_experience: answers['event_experience'] || 0,
            
            // Q3: drink_taste (string)
            drink_taste: answers['drink_taste'] || '',
            
            // Q4: cup_quality (int) - mapped from boolean
            cup_quality: answers['cup_quality'] === true ? 1 : 0,
            
            // Q5: additional_comments (text)
            additional_comments: answers['additional_comments'] || ''
        };
        
        console.log('Saving response:', responseData);
        await saveResponse(responseData);
        Alert.alert("Thank you!", "Your feedback has been saved.", [
            { text: "OK", onPress: resetSurvey }
        ]);
    } catch (e) {
        console.error(e);
        Alert.alert("Error", "Failed to save response.");
        // Reset anyway to avoid stuck state in demo
        resetSurvey();
    }
  };
  
  const resetSurvey = () => {
      setAnswers({});
      setCurrentStep(0);
      setIsExiting(false);
  };

  const currentQuestion = QUESTIONS[currentStep];
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
         <View style={styles.progressBarContainer}>
            <View style={[styles.progressFill, { width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }]} />
         </View>
         
         <View style={styles.headerControls}>
            {currentStep > 0 ? (
                <AnimatedButton onPress={handleBackStep} style={styles.backButton}>
                    <FontAwesome name="chevron-left" size={16} color="#004080" />
                    <Text style={styles.backButtonText}>Back</Text>
                </AnimatedButton>
            ) : <View />}
            
            <Text style={styles.stepText}>Step {currentStep + 1} of {QUESTIONS.length}</Text>
         </View>
      </View>
      
      <View style={styles.contentContainer}>
          <SlideTransition
            key={currentStep} 
            isVisible={!isExiting}
            direction={isExiting ? 'left' : 'right'}
            onExited={handleNextStep}
            style={styles.slide}
          >
            <Text style={styles.questionTitle}>{currentQuestion.title}</Text>
            
            <View style={styles.inputContainer}>
                {currentQuestion.type === QuestionType.STAR_RATING && (
                    <StarRating rating={answers[currentQuestion.id] || 0} onRate={handleAnswer} />
                )}
                {currentQuestion.type === QuestionType.EMOJI_RATING && (
                    <EmojiRating selected={answers[currentQuestion.id]} onSelect={handleAnswer} />
                )}
                {currentQuestion.type === QuestionType.OPTION_SELECTION && (
                    <OptionSelection 
                        selected={answers[currentQuestion.id]} 
                        onSelect={handleAnswer} 
                        options={currentQuestion.options || []}
                    />
                )}
                {currentQuestion.type === QuestionType.YES_NO && (
                    <YesNoToggle value={answers[currentQuestion.id]} onToggle={handleAnswer} />
                )}
                {currentQuestion.type === QuestionType.TEXT_INPUT && (
                    <View style={{ width: '100%' }}>
                        <TextInput 
                            style={styles.textInput}
                            multiline
                            numberOfLines={4}
                            placeholder="Type your feedback here..."
                            placeholderTextColor="#999"
                            value={answers[currentQuestion.id] || ''}
                            onChangeText={(text) => setAnswers((prev: any) => ({...prev, [currentQuestion.id]: text}))}
                        />
                        <AnimatedButton onPress={triggerNext} style={styles.nextButton}>
                            <Text style={styles.nextButtonText}>Submit Survey</Text>
                        </AnimatedButton>
                    </View>
                )}
            </View>
          </SlideTransition>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#004080', // Deep Blue
  },
  stepText: {
    textAlign: 'right',
    color: '#666',
    fontSize: 14,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    // padding: 20, // SlideTransition handles padding or content
  },
  slide: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
  },
  questionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#004080',
    marginBottom: 40,
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    alignItems: 'center',
  },
  textInput: {
    width: '100%',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    padding: 15,
    minHeight: 120,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
    textAlignVertical: 'top',
  },
  nextButton: {
    backgroundColor: '#004080',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerControls: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
  },
  backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      padding: 5,
      // Removed absolute positioning
  },
  backButtonText: {
      color: '#004080',
      fontSize: 16,
      fontWeight: '600',
  }
});
