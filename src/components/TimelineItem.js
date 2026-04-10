import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TimelineItem({ date, status, location, done, isLast }) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={[styles.dot, done ? styles.dotDone : styles.dotPending]} />
        {!isLast && <View style={styles.line} />}
      </View>
      <View style={styles.content}>
        <Text style={styles.date}>{date}</Text>
        <Text style={styles.status}>{status}</Text>
        {location ? <Text style={styles.location}>📍 {location}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  left: {
    alignItems: 'center',
    width: 24,
    marginRight: 12,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginTop: 4,
    zIndex: 1,
  },
  dotDone: {
    backgroundColor: '#22c55e',
  },
  dotPending: {
    backgroundColor: '#d1d5db',
    borderWidth: 2,
    borderColor: '#9ca3af',
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: '#e5e7eb',
    marginTop: 2,
    marginBottom: -4,
  },
  content: {
    flex: 1,
    paddingBottom: 20,
  },
  date: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  location: {
    fontSize: 12,
    color: '#6b7280',
  },
});
