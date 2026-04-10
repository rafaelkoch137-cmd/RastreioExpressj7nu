import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, StatusBar, Platform, ActivityIndicator,
} from 'react-native';
import { detectAndTrack } from '../utils/api';
import { identifyCarrier } from '../utils/carriers';

const EXAMPLES = [
  { label: 'Correios', code: 'AA123456789BR' },
  { label: 'AliExpress', code: 'LP00123456789CN' },
  { label: 'Shopee', code: 'SPX00123456789' },
  { label: 'SHEIN', code: 'SHEINABCDEF12' },
];

export default function HomeScreen({ navigation }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = async (trackCode) => {
    const c = (trackCode || code).trim().toUpperCase();
    if (!c) { setError('Digite um código de rastreamento.'); return; }

    setError('');
    setLoading(true);

    try {
      const result = await detectAndTrack(c);
      const carrier = identifyCarrier(c);
      navigation.navigate('Tracking', { code: c, carrier, trackingData: result });
    } catch (err) {
      console.log(err?.response?.data);
      setError('Não foi possível rastrear. Verifique o código e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a3a6b" />

      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Text style={styles.headerIconText}>📦</Text>
        </View>
        <View>
          <Text style={styles.headerTitle}>RastreioExpress</Text>
          <Text style={styles.headerSub}>Rastreamento Global</Text>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Digite o código de rastreamento"
            placeholderTextColor="#9ca3af"
            value={code}
            onChangeText={(t) => { setCode(t); setError(''); }}
            autoCapitalize="characters"
            returnKeyType="search"
            onSubmitEditing={() => handleTrack()}
            editable={!loading}
          />
          <TouchableOpacity style={styles.searchBtn} onPress={() => handleTrack()} disabled={loading}>
            {loading
              ? <ActivityIndicator color="#fff" size="small" />
              : <Text style={styles.searchBtnText}>🔍</Text>
            }
          </TouchableOpacity>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Text style={styles.examplesLabel}>Experimente com códigos de exemplo:</Text>
        <View style={styles.examplesRow}>
          {EXAMPLES.map((e) => (
            <TouchableOpacity
              key={e.label}
              style={styles.exampleChip}
              onPress={() => { setCode(e.code); handleTrack(e.code); }}
              disabled={loading}
            >
              <Text style={styles.exampleChipText}>{e.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>✨  Rastreamento Inteligente</Text>
          <View style={styles.featureItem}>
            <Text style={styles.featureCheck}>✓</Text>
            <Text style={styles.featureText}>Identifica automaticamente a plataforma e transportadora</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureCheck}>✓</Text>
            <Text style={styles.featureText}>Integra dados da China e Brasil em uma única timeline</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureCheck}>✓</Text>
            <Text style={styles.featureText}>Suporta Correios, AliExpress, Shopee, SHEIN e mais</Text>
          </View>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>RastreioExpress © 2026</Text>
        <Text style={styles.footerSub}>Rastreamento integrado para suas compras internacionais</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: {
    backgroundColor: '#1a3a6b',
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 48 : 56,
    paddingBottom: 20,
  },
  headerIcon: {
    width: 44, height: 44, borderRadius: 10,
    backgroundColor: '#f59e0b',
    alignItems: 'center', justifyContent: 'center',
  },
  headerIconText: { fontSize: 22 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#fff' },
  headerSub: { fontSize: 12, color: '#93c5fd' },
  body: { padding: 16, paddingBottom: 32 },
  searchRow: {
    flexDirection: 'row', backgroundColor: '#fff',
    borderRadius: 10, overflow: 'hidden', marginBottom: 8,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06,
    shadowRadius: 4, shadowOffset: { width: 0, height: 2 },
  },
  input: {
    flex: 1, paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 15, color: '#111827',
  },
  searchBtn: {
    backgroundColor: '#1a3a6b', paddingHorizontal: 18,
    alignItems: 'center', justifyContent: 'center', minWidth: 52,
  },
  searchBtnText: { fontSize: 18 },
  error: { color: '#dc2626', fontSize: 13, marginBottom: 8, marginLeft: 4 },
  examplesLabel: { fontSize: 13, color: '#6b7280', marginBottom: 8, marginTop: 4 },
  examplesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  exampleChip: {
    backgroundColor: '#fff', borderRadius: 20,
    borderWidth: 1, borderColor: '#e5e7eb',
    paddingHorizontal: 14, paddingVertical: 6,
  },
  exampleChipText: { fontSize: 13, color: '#374151', fontWeight: '500' },
  featureCard: {
    backgroundColor: '#eff6ff', borderRadius: 12,
    borderWidth: 1, borderColor: '#bfdbfe', padding: 16,
  },
  featureTitle: { fontSize: 15, fontWeight: '700', color: '#1e3a8a', marginBottom: 12 },
  featureItem: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  featureCheck: { color: '#16a34a', fontWeight: '700', fontSize: 14 },
  featureText: { flex: 1, fontSize: 13, color: '#374151', lineHeight: 18 },
  footer: {
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb',
    alignItems: 'center', paddingVertical: 14,
  },
  footerText: { fontSize: 12, color: '#6b7280', fontWeight: '500' },
  footerSub: { fontSize: 11, color: '#9ca3af', marginTop: 2 },
});