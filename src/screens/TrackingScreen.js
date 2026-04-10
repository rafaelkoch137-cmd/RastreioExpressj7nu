import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, Platform,
} from 'react-native';
import TimelineItem from '../components/TimelineItem';
import { getMockTracking } from '../utils/carriers';

export default function TrackingScreen({ route, navigation }) {
  const { code, carrier } = route.params;
  const tracking = getMockTracking(code, carrier);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a3a6b" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerIcon}>
          <Text style={styles.headerIconText}>📦</Text>
        </View>
        <View>
          <Text style={styles.headerTitle}>RastreioExpress</Text>
          <Text style={styles.headerSub}>Rastreamento Global</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>

        {/* SEARCH BAR (decorativo) */}
        <View style={styles.searchBar}>
          <Text style={styles.searchBarCode}>{code}</Text>
          <Text style={styles.searchIcon}>🔍</Text>
        </View>

        {/* INFO CARD */}
        <View style={styles.infoCard}>
          <View style={styles.infoCardHeader}>
            <Text style={styles.infoCardIcon}>📦</Text>
            <View>
              <Text style={styles.infoCardTitle}>Informações da Encomenda</Text>
              <Text style={styles.infoCardCode}>{code}</Text>
            </View>
          </View>

          <InfoRow icon="🚚" label="Status Atual" value={tracking.status} bold />
          <InfoRow icon="🌐" label="Plataforma" value={carrier.brazil.name} />
          <InfoRow icon="📅" label="Previsão de Entrega" value={tracking.estimatedDelivery} />
          <InfoRow icon="🗺️" label="Rota" value={tracking.route} last />
        </View>

        {/* CORREIOS TIMELINE */}
        <SectionHeader
          flag="BR"
          flagBg="#009c3b"
          title="Rastreamento no Brasil"
          subtitle={carrier.brazil.name}
          badgeBg="#009c3b"
        />
        <View style={styles.timelineCard}>
          {tracking.brazilEvents.map((item, i) => (
            <TimelineItem
              key={i}
              date={item.date}
              status={item.status}
              location={item.location}
              done={item.done}
              isLast={i === tracking.brazilEvents.length - 1}
            />
          ))}
        </View>

        {/* CHINA TIMELINE */}
        <SectionHeader
          flag="CN"
          flagBg="#de2910"
          title="Rastreamento na Origem"
          subtitle={carrier.china.name}
          badgeBg="#de2910"
        />
        <View style={styles.timelineCard}>
          {tracking.chinaEvents.map((item, i) => (
            <TimelineItem
              key={i}
              date={item.date}
              status={item.status}
              location={item.location}
              done={item.done}
              isLast={i === tracking.chinaEvents.length - 1}
            />
          ))}
        </View>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ℹ️ Os dados exibidos são simulados para demonstração. Em produção, conecte às APIs reais dos Correios e transportadoras.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

function InfoRow({ icon, label, value, bold, last }) {
  return (
    <View style={[styles.infoRow, last && { borderBottomWidth: 0 }]}>
      <View style={styles.infoRowLeft}>
        <Text style={styles.infoRowIcon}>{icon}</Text>
        <View>
          <Text style={styles.infoRowLabel}>{label}</Text>
          <Text style={[styles.infoRowValue, bold && { fontWeight: '700', color: '#1a3a6b' }]}>
            {value}
          </Text>
        </View>
      </View>
    </View>
  );
}

function SectionHeader({ flag, flagBg, title, subtitle, badgeBg }) {
  return (
    <View style={[styles.sectionHeader, { backgroundColor: flagBg }]}>
      <View style={[styles.flagBadge, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
        <Text style={styles.flagText}>{flag}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View style={[styles.carrierBadge, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
        <Text style={styles.carrierBadgeText}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },

  header: {
    backgroundColor: '#1a3a6b',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 48 : 56,
    paddingBottom: 20,
  },
  backBtn: { marginRight: 4 },
  backText: { fontSize: 22, color: '#fff' },
  headerIcon: {
    width: 44, height: 44, borderRadius: 10,
    backgroundColor: '#f59e0b',
    alignItems: 'center', justifyContent: 'center',
  },
  headerIconText: { fontSize: 22 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#fff' },
  headerSub: { fontSize: 12, color: '#93c5fd' },

  body: { padding: 16, paddingBottom: 40 },

  searchBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff', borderRadius: 10,
    paddingHorizontal: 16, paddingVertical: 14,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, shadowOffset: { width: 0, height: 2 },
  },
  searchBarCode: { fontSize: 15, color: '#111827', fontWeight: '500' },
  searchIcon: { fontSize: 18 },

  infoCard: {
    backgroundColor: '#1a3a6b',
    borderRadius: 12, marginBottom: 16,
    overflow: 'hidden',
  },
  infoCardHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.15)',
  },
  infoCardIcon: { fontSize: 24 },
  infoCardTitle: { fontSize: 16, fontWeight: '700', color: '#fff' },
  infoCardCode: { fontSize: 12, color: '#93c5fd' },

  infoRow: {
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  infoRowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  infoRowIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  infoRowLabel: { fontSize: 11, color: '#93c5fd', marginBottom: 1 },
  infoRowValue: { fontSize: 14, color: '#fff', fontWeight: '500' },

  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    borderRadius: 10, padding: 14, marginBottom: 2,
  },
  flagBadge: {
    width: 32, height: 32, borderRadius: 6,
    alignItems: 'center', justifyContent: 'center',
  },
  flagText: { fontSize: 11, fontWeight: '700', color: '#fff' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#fff' },
  carrierBadge: {
    borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4,
  },
  carrierBadgeText: { fontSize: 11, color: '#fff', fontWeight: '600' },

  timelineCard: {
    backgroundColor: '#fff',
    borderRadius: 10, padding: 16,
    marginBottom: 16,
    elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 3, shadowOffset: { width: 0, height: 1 },
  },

  disclaimer: {
    backgroundColor: '#fef9c3', borderRadius: 10,
    borderWidth: 1, borderColor: '#fde68a',
    padding: 12,
  },
  disclaimerText: { fontSize: 12, color: '#92400e', lineHeight: 18 },
});
