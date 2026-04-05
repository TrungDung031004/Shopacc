import { router, useLocalSearchParams } from 'expo-router';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProductCard } from '../components/ProductCard';
import { db } from '../firebaseConfig';

const BACK_ICON = require('../assets/images/arrow.png'); 

export default function ShopScreen() {
  const { gameName } = useLocalSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'sanpham'), where('loaisp', '==', gameName));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(list);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [gameName]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Image source={BACK_ICON} style={styles.headerIcon} />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>{gameName}</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <TouchableOpacity 
        style={styles.createBanner} 
        onPress={() => router.push({ pathname: 'explore', params: { defaultGame: gameName as string } })}
      >
        <Text style={styles.createText}>➕ Create New Account for {gameName}</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={products}
          renderItem={({ item }) => <ProductCard item={item} />}
          keyExtractor={item => item.id}
          numColumns={2}
          key={"grid-2"}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  headerContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingTop: 50, paddingBottom: 10, backgroundColor: '#fff' },
  iconBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerIcon: { width: 25, height: 25, resizeMode: 'contain' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  createBanner: { backgroundColor: '#007AFF', margin: 15, padding: 12, borderRadius: 10, alignItems: 'center' },
  createText: { color: '#fff', fontWeight: 'bold' },
  listContent: { paddingHorizontal: 10, paddingBottom: 20 },
  row: { justifyContent: 'space-between' },
});