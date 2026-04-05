import { router } from 'expo-router';
import { deleteDoc, doc } from 'firebase/firestore';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { db } from '../firebaseConfig';

const EDIT_ICON = require('../assets/images/pencil.png');
const DELETE_ICON = require('../assets/images/trash.png');

const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 20;

export const ProductCard = ({ item }) => {
  const handleDelete = async () => {
    try { await deleteDoc(doc(db, "sanpham", item.id)); } catch (e) { console.log(e); }
  };

  const handleEdit = () => {
    router.push({
      pathname: 'explore',
      params: { 
        id: item.id, idsanpham: item.idsanpham, tensp: item.tensp,
        loaisp: item.loaisp, gia: item.gia?.toString(), hinhanh: item.hinhanh
      }
    });
  };

  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <Image source={{ uri: item.hinhanh }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.tensp}</Text>
        <Text style={styles.categoryText} numberOfLines={1}>🎮 {item.loaisp}</Text>
        <Text style={styles.price}>{item.gia?.toLocaleString()} đ</Text>
        
        <View style={styles.btnRow}>
          <TouchableOpacity style={[styles.btn, styles.btnBlue]} onPress={handleEdit}>
            <Image source={EDIT_ICON} style={styles.btnIcon} />
            <Text style={styles.btnText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, styles.btnRed]} onPress={handleDelete}>
            <Image source={DELETE_ICON} style={styles.btnIcon} />
            <Text style={styles.btnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 10, marginBottom: 15, elevation: 2, borderWidth: 1, borderColor: '#eee', overflow: 'hidden' },
  image: { width: '100%', height: 110 },
  info: { padding: 8 },
  title: { fontSize: 13, fontWeight: 'bold', height: 35, color: '#333' },
  categoryText: { fontSize: 11, color: '#007AFF', fontWeight: '600', marginVertical: 3 },
  price: { fontSize: 15, color: '#ff4d4f', fontWeight: 'bold', marginBottom: 8 },
  
  btnRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    marginTop: 5 
  },
  btn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center',
    paddingVertical: 6, 
    paddingHorizontal: 4,
    borderRadius: 6, 
    flex: 0.48,
  },
  btnBlue: { backgroundColor: '#007AFF' },
  btnRed: { backgroundColor: '#ff4d4f' },
  
  btnIcon: { 
    width: 14, 
    height: 14, 
    marginRight: 4, 
    tintColor: '#fff', 
    resizeMode: 'contain'
  },
  btnText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 11 
  }
});