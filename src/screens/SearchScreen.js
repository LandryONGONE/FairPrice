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
import { MOCK_PRODUCTS, MOCK_FARMERS } from '../data/mockData';
import { COLORS, SPACING, FONT_SIZES } from '../constants/theme';

export default function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  // Flatten all products with farmer info
  const allProducts = Object.keys(MOCK_PRODUCTS).flatMap(farmerId => {
    const farmer = MOCK_FARMERS.find(f => f.id === farmerId);
    return MOCK_PRODUCTS[farmerId].map(product => ({
      ...product,
      farmerName: farmer?.name,
      farmerImage: farmer?.image,
    }));
  });

  const filteredProducts = searchQuery.length > 0
    ? allProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.farmerName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const renderProductCard = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetails', { product: item })}
    >
      <Text style={styles.productIcon}>{item.image}</Text>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <View style={styles.farmerTag}>
          <Text style={styles.farmerIcon}>{item.farmerImage}</Text>
          <Text style={styles.farmerName}>{item.farmerName}</Text>
        </View>
        <Text style={styles.productDescription}>{item.description}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{item.price.toFixed(2)} €</Text>
          <Text style={styles.unit}>/ {item.unit}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>
        {searchQuery.length === 0 ? '🔍' : '😔'}
      </Text>
      <Text style={styles.emptyText}>
        {searchQuery.length === 0
          ? 'Recherchez des produits parmi tous nos fermiers'
          : 'Aucun produit trouvé'}
      </Text>
      {searchQuery.length > 0 && (
        <Text style={styles.emptySubtext}>
          Essayez d'autres mots-clés
        </Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Chercher produits, fermiers..."
          placeholderTextColor={COLORS.textLight}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus={true}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {searchQuery.length > 0 && filteredProducts.length > 0 && (
        <Text style={styles.resultCount}>
          {filteredProducts.length} résultat{filteredProducts.length > 1 ? 's' : ''}
        </Text>
      )}

      <FlatList
        data={filteredProducts}
        renderItem={renderProductCard}
        keyExtractor={item => item.id}
        contentContainerStyle={
          filteredProducts.length === 0
            ? styles.emptyListContainer
            : styles.listContainer
        }
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 25,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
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
  resultCount: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  listContainer: {
    padding: SPACING.md,
  },
  emptyListContainer: {
    flex: 1,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  productIcon: {
    fontSize: 48,
    marginRight: SPACING.md,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  farmerTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: SPACING.xs,
  },
  farmerIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  farmerName: {
    fontSize: FONT_SIZES.small,
    color: COLORS.text,
    fontWeight: '600',
  },
  productDescription: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    marginBottom: SPACING.sm,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: FONT_SIZES.xlarge,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  unit: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    marginLeft: SPACING.xs,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    fontSize: FONT_SIZES.large,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  emptySubtext: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textLight,
    textAlign: 'center',
  },
});
