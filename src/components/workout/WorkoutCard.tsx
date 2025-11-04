import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export type WorkoutCardProps = {
  type: 'strength' | 'cardio' | 'yoga' | 'mobility';
  date: string;
  durationMinutes: number;
  notes?: string;
};

const WorkoutCard: React.FC<WorkoutCardProps> = React.memo(({ type, date, durationMinutes, notes }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.type}>{type.toUpperCase()}</Text>
      <Text style={styles.date}>{new Date(date).toLocaleDateString()}</Text>
      <Text style={styles.duration}>{durationMinutes} min</Text>
      {notes ? <Text style={styles.notes}>{notes}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  type: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  date: {
    color: '#888',
    marginBottom: 4,
  },
  duration: {
    color: '#333',
    marginBottom: 4,
  },
  notes: {
    color: '#555',
    fontStyle: 'italic',
  },
});

export default WorkoutCard;
