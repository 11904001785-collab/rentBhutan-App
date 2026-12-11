import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,

  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

const TYPES = ['All', 'Apartment', 'House', 'Room'];
const BEDROOMS = ['Any', '1', '2', '3', '4+'];
const BATHROOMS = ['Any', '1', '2', '3'];
const FURNITURE = ['Any', 'Furnished', 'Unfurnished'];

function ChoiceGroup({ title, options, value, onChange, horizontal = true }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={[styles.choiceRow, !horizontal && styles.choiceColumn]}>
        {options.map((option) => {
          const selected = value === option;
          return (
            <TouchableOpacity
              key={option}
              activeOpacity={0.8}
              onPress={() => onChange(option)}
              style={[styles.choice, selected && styles.choiceSelected]}
            >
              <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>
                {option === 'Apartment' ? 'Apartments' : option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function SearchFilterScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [search, setSearch] = useState(String(params.search || ''));
  const [type, setType] = useState(String(params.type || 'All'));
  const [minPrice, setMinPrice] = useState(String(params.minPrice || '0'));
  const [maxPrice, setMaxPrice] = useState(String(params.maxPrice || '100100'));
  const [bedrooms, setBedrooms] = useState(String(params.bedrooms || 'Any'));
  const [bathrooms, setBathrooms] = useState(String(params.bathrooms || 'Any'));
  const [furniture, setFurniture] = useState(String(params.furnished || params.furniture || 'Any'));

  const applyFilters = () => {
    const min = Math.max(0, Number(minPrice) || 0);
    const max = Math.max(0, Number(maxPrice) || 100100);

    router.replace({
      pathname: '/tenant-home',
      params: {
        search: search.trim(),
        type,
        minPrice: String(Math.min(min, max)),
        maxPrice: String(Math.max(min, max)),
        bedrooms,
        bathrooms,
        furnished: furniture,
      },
    });
  };

  const clearFilters = () => {
    setSearch('');
    setType('All');
    setMinPrice('0');
    setMaxPrice('100100');
    setBedrooms('Any');
    setBathrooms('Any');
    setFurniture('Any');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={23} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Find Your Perfect Home</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={21} color={COLORS.muted} />
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder="Search properties, areas..."
              placeholderTextColor="#9CA3AF"
              returnKeyType="search"
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={19} color={COLORS.muted} />
              </TouchableOpacity>
            )}
          </View>

          <ChoiceGroup
            title="Property Type"
            options={TYPES}
            value={type}
            onChange={setType}
          />

          <View style={styles.panel}>
            <View style={styles.panelHeading}>
              <View>
                <Text style={styles.sectionTitle}>Monthly Rent</Text>
                <Text style={styles.helperText}>Set your preferred budget in Ngultrum</Text>
              </View>
              <Ionicons name="wallet-outline" size={21} color={COLORS.blue} />
            </View>

            <View style={styles.priceInputs}>
              <View style={styles.priceField}>
                <Text style={styles.fieldLabel}>Minimum (Nu.)</Text>
                <TextInput
                  style={styles.priceInput}
                  value={minPrice}
                  onChangeText={(value) => setMinPrice(value.replace(/[^0-9]/g, ''))}
                  keyboardType="number-pad"
                  placeholder="0"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              <View style={styles.priceDivider} />
              <View style={styles.priceField}>
                <Text style={styles.fieldLabel}>Maximum (Nu.)</Text>
                <TextInput
                  style={styles.priceInput}
                  value={maxPrice}
                  onChangeText={(value) => setMaxPrice(value.replace(/[^0-9]/g, ''))}
                  keyboardType="number-pad"
                  placeholder="100100"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>
            <View style={styles.budgetHint}>
              <Ionicons name="information-circle-outline" size={15} color={COLORS.blue} />
              <Text style={styles.budgetHintText}>The minimum and maximum values will be applied to monthly rent.</Text>
            </View>
          </View>

          <ChoiceGroup
            title="Bedrooms"
            options={BEDROOMS}
            value={bedrooms}
            onChange={setBedrooms}
          />

          <ChoiceGroup
            title="Washrooms"
            options={BATHROOMS}
            value={bathrooms}
            onChange={setBathrooms}
          />

          <ChoiceGroup
            title="Furniture"
            options={FURNITURE}
            value={furniture}
            onChange={setFurniture}
          />

          <View style={styles.bottomNote}>
            <Ionicons name="shield-checkmark-outline" size={17} color={COLORS.muted} />
            <Text style={styles.bottomNoteText}>You can change these filters at any time.</Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
            <Text style={styles.clearButtonText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.applyButton} onPress={applyFilters} activeOpacity={0.85}>
            <Text style={styles.applyButtonText}>Apply Filters</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const COLORS = {
  blue: '#2B5B9E',
  blueLight: '#EEF3FA',
  text: '#1A1A1A',
  muted: '#6B7280',
  background: '#FFFFFF',
  panel: '#F5F7FA',
  border: '#E2E8F0',
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    minHeight: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  headerSpacer: { width: 40 },
  content: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 30,
  },
  searchBox: {
    minHeight: 52,
    borderRadius: 15,
    backgroundColor: COLORS.panel,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.text,
  },
  section: { marginBottom: 23 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 13,
  },
  choiceRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  choiceColumn: { flexDirection: 'column' },
  choice: {
    minHeight: 42,
    paddingHorizontal: 17,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: COLORS.panel,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  choiceSelected: {
    backgroundColor: COLORS.blue,
    borderColor: COLORS.blue,
  },
  choiceText: { fontSize: 14, color: '#4B5563', fontWeight: '500' },
  choiceTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  panel: {
    padding: 17,
    borderRadius: 17,
    backgroundColor: COLORS.panel,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 23,
  },
  panelHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  helperText: { fontSize: 12, color: COLORS.muted, marginTop: -6, marginBottom: 14 },
  priceInputs: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  priceField: { flex: 1 },
  fieldLabel: { fontSize: 11, color: COLORS.muted, marginBottom: 7 },
  priceInput: {
    height: 47,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#D5DDE8',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
  },
  priceDivider: { width: 10, height: 1, backgroundColor: '#9CA3AF', marginTop: 20 },
  budgetHint: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 13 },
  budgetHintText: { flex: 1, color: COLORS.muted, fontSize: 11, lineHeight: 16 },
  bottomNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingTop: 2,
    paddingBottom: 6,
  },
  bottomNoteText: { color: COLORS.muted, fontSize: 12 },
  footer: {
    flexDirection: 'row',
    gap: 11,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#E9EDF2',
    backgroundColor: '#FFFFFF',
  },
  clearButton: {
    minWidth: 92,
    paddingHorizontal: 14,
    height: 50,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  clearButtonText: { color: COLORS.blue, fontSize: 15, fontWeight: '700' },
  applyButton: {
    flex: 1,
    height: 50,
    borderRadius: 13,
    backgroundColor: COLORS.blue,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
  },
  applyButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
