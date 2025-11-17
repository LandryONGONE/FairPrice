import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { MOCK_FARMERS } from '../data/mockData';
import { COLORS, SPACING, FONT_SIZES } from '../constants/theme';
import { useCart } from '../context/CartContext';

export default function HomeScreen({ navigation }) {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFarmers = MOCK_FARMERS.filter(farmer =>
    farmer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.searchHeaderButton}
            onPress={() => navigation.navigate('Search')}
          >
            
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.cartButtonText}>🛒</Text>
            {itemCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, itemCount]);

  const renderFarmerCard = ({ item }) => (
    <TouchableOpacity
      style={styles.farmerCard}
      onPress={() => navigation.navigate('FarmerCatalog', { farmer: item })}
    >
      <Text style={styles.farmerIcon}>{item.image}</Text>
      <View style={styles.farmerInfo}>
        <Text style={styles.farmerName}>{item.name}</Text>
        <Text style={styles.farmerLocation}>📍 {item.location}</Text>
        <Text style={styles.farmerDescription}>{item.description}</Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bienvenue sur FairPrice</Text>
        <Text style={styles.subtitle}>
          Faites des économies et achetez directement auprès de fermiers, artisans et agriculteurs et soutenez l'économie locale & durable.
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un fermier, produit ou région..."
          placeholderTextColor={COLORS.textLight}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <Text style={styles.sectionTitle}>
        {searchQuery ? `Résultats (${filteredFarmers.length})` : 'Nos Fermiers, agriculteurs et artisans'}
      </Text>
      
      <FlatList
        data={filteredFarmers}
        renderItem={renderFarmerCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SPACING.lg,
    backgroundColor: COLORS.primary,
  },
  title: {
    fontSize: FONT_SIZES.xxlarge,
    fontWeight: 'bold',
    color: COLORS.background,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.background,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    padding: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  listContainer: {
    padding: SPACING.md,
  },
  farmerCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    alignItems: 'center',
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  farmerIcon: {
    fontSize: 48,
    marginRight: SPACING.md,
  },
  farmerInfo: {
    flex: 1,
  },
  farmerName: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  farmerLocation: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  farmerDescription: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
  },
  arrow: {
    fontSize: FONT_SIZES.xlarge,
    color: COLORS.primary,
    marginLeft: SPACING.sm,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 25,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    fontSize: FONT_SIZES.xlarge,
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    paddingVertical: SPACING.xs,
  },
  clearIcon: {
    fontSize: FONT_SIZES.xlarge,
    color: COLORS.textLight,
    paddingHorizontal: SPACING.xs,
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchHeaderButton: {
    marginRight: SPACING.sm,
  },
  searchHeaderButtonText: {
    fontSize: FONT_SIZES.xlarge,
  },
  cartButton: {
    marginRight: SPACING.md,
    position: 'relative',
  },
  cartButtonText: {
    fontSize: FONT_SIZES.xlarge,
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: COLORS.error,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: COLORS.background,
    fontSize: FONT_SIZES.small,
    fontWeight: 'bold',
  },
});
