import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import { documentDirectory, cacheDirectory, writeAsStringAsync } from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { getAllResponses, clearDatabase } from '../services/database';
import { SurveyResponse } from '../types';
import { AnimatedButton } from '../components/AnimatedButton';

interface AdminScreenProps {
  onBack: () => void;
}

export const AdminScreen: React.FC<AdminScreenProps> = ({ onBack }) => {
  const [responses, setResponses] = useState<SurveyResponse[]>([]);

  useEffect(() => {
    loadResponses();
  }, []);

  const loadResponses = async () => {
    const data = await getAllResponses();
    setResponses(data);
  };

  const handleExport = async () => {
    if (responses.length === 0) {
      Alert.alert('No Data', 'There are no responses to export.');
      return;
    }

    // Convert to CSV
    const headers = ['ID', 'Timestamp', 'Cup Quality (Reuse)', 'Event Experience', 'Drink Taste', 'Durability Rating', 'Comments'];
    const csvContent = [
      headers.join(','),
      ...responses.map(r => [
        r.id,
        new Date(r.timestamp).toISOString(),
        r.cup_quality,
        r.event_experience,
        `"${r.drink_taste}"`,
        r.durability_rating,
        `"${(r.additional_comments || '').replace(/"/g, '""')}"`
      ].join(','))
    ].join('\n');

    const fileName = `survey_export_${Date.now()}.csv`;
    const directory = cacheDirectory || documentDirectory;

    if (!directory) {
        Alert.alert('Error', 'Could not access file system');
        return;
    }

    const filePath = `${directory}${fileName}`;

    try {
      await writeAsStringAsync(filePath, csvContent);
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(filePath);
      } else {
        Alert.alert('Error', 'Sharing is not available on this device');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to export data');
    }
  };
  
  const handleClear = () => {
      Alert.alert('Confirm', 'Are you sure you want to delete all data?', [
          { text: 'Cancel', style: 'cancel'},
          { text: 'Delete', style: 'destructive', onPress: async () => {
              await clearDatabase();
              loadResponses();
          }}
      ]);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton onPress={onBack}>
            <Text style={styles.backButton}>Back</Text>
        </AnimatedButton>
        <Text style={styles.title}>Admin Dashboard</Text>
        <View style={{ width: 50 }} /> 
      </View>
      
      <View style={styles.stats}>
          <Text style={styles.statText}>Total Responses: {responses.length}</Text>
      </View>

      <FlatList
        data={responses}
        keyExtractor={(item) => item.id?.toString() || ''}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.rowText}>ID: {item.id} | {new Date(item.timestamp).toLocaleString()}</Text>
          </View>
        )}
        style={styles.list}
      />
      
      <View style={styles.actions}>
          <AnimatedButton onPress={handleExport} style={styles.exportButton}>
            <Text style={styles.buttonText}>Export to CSV</Text>
          </AnimatedButton>
          
           <AnimatedButton onPress={handleClear} style={styles.clearButton}>
            <Text style={styles.buttonText}>Clear Data</Text>
          </AnimatedButton>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 80, // Increased top padding to move header down
  },
  header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      marginBottom: 20,
  },
  title: {
      fontSize: 20,
      fontWeight: 'bold',
  },
  backButton: {
      color: '#004080',
      fontSize: 16,
      padding: 10,
  },
  stats: {
      padding: 20,
      backgroundColor: '#f9f9f9',
  },
  statText: {
      fontSize: 16,
  },
  list: {
      flex: 1,
  },
  row: {
      padding: 15,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
  },
  rowText: {
      fontSize: 14,
  },
  actions: {
      padding: 20,
      gap: 10,
      paddingBottom: 40, // Added bottom padding to move buttons up
  },
  exportButton: {
      backgroundColor: '#2e7d32',
      padding: 15,
      borderRadius: 8,
      alignItems: 'center',
  },
  clearButton: {
      backgroundColor: '#c62828',
      padding: 15,
      borderRadius: 8,
      alignItems: 'center',
  },
  buttonText: {
      color: '#fff',
      fontWeight: 'bold',
  }
});
