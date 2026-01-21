import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const PRODUCTS = [
  {
    id: '1',
    name: 'Butterscotch Cake',
    price: '₹450',
    image: 'https://images.unsplash.com/photo-1601979031925-424e53b6caaa',
  },
  {
    id: '2',
    name: 'Chocolate Pastry',
    price: '₹120',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587',
  },
  {
    id: '3',
    name: 'Vanilla Cupcake',
    price: '₹90',
    image: 'https://images.unsplash.com/photo-1599785209707-28a9b9c70f61',
  },
];

const ProductListScreen = () => {
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ProductListScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F6F6',
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    elevation: 3,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#27AE60',
    marginVertical: 4,
  },
  button: {
    backgroundColor: '#FF6F00',
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});
