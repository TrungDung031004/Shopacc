import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { addDoc, collection, doc, updateDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from '../firebaseConfig';

const BACK_ICON = require('../assets/images/arrow.png'); 

export default function ExploreScreen() {
  const params = useLocalSearchParams();
  const [idsanpham, setIdSanPham] = useState('');
  const [tensp, setTenSP] = useState('');
  const [loaisp, setLoaiSP] = useState('');
  const [gia, setGia] = useState('');
  const [hinhanh, setHinhAnh] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!isLoaded) {
      if (params.id) {
        setIdSanPham(params.idsanpham as string || '');
        setTenSP(params.tensp as string || '');
        setLoaiSP(params.loaisp as string || '');
        setGia(params.gia as string || '');
        setHinhAnh(params.hinhanh as string || null);
      } else if (params.defaultGame) {
        setLoaiSP(params.defaultGame as string);
      }
      setIsLoaded(true);
    }
  }, [params, isLoaded]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.2,
      base64: true,
    });
    if (!result.canceled) setHinhAnh(`data:image/jpeg;base64,${result.assets[0].base64}`);
  };

  const handleSave = async () => {
    if (!tensp || !gia) { Alert.alert("Error", "Name and Price are required!"); return; }
    setLoading(true);
    try {
      const data = { idsanpham, tensp, loaisp, gia: Number(gia), hinhanh };
      if (params.id) await updateDoc(doc(db, "sanpham", params.id as string), data);
      else await addDoc(collection(db, "sanpham"), data);
      router.back();
    } catch (e: any) { console.error(e); } 
    finally { setLoading(false); }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Image source={BACK_ICON} style={styles.headerIcon} />
        </TouchableOpacity>
        <Text style={styles.title}>{params.id ? "EDIT" : "CREATE"}</Text>
        <View style={{width: 40}}/>
      </View>
      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="Product ID" value={idsanpham} onChangeText={setIdSanPham} />
        <TextInput style={styles.input} placeholder="Account Name" value={tensp} onChangeText={setTenSP} />
        <TextInput style={styles.input} placeholder="Game Category" value={loaisp} onChangeText={setLoaiSP} />
        <TextInput style={styles.input} placeholder="Price" value={gia} onChangeText={setGia} keyboardType="numeric" />
        <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
            {hinhanh ? <Image source={{ uri: hinhanh }} style={{width:'100%',height:'100%'}} /> : <Text>📷 Select Image</Text>}
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={{color:'#fff',fontWeight:'bold'}}>SAVE</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 50, paddingBottom: 10, alignItems: 'center' },
  iconBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerIcon: { width: 25, height: 25, resizeMode: 'contain' }, 
  title: { fontSize: 20, fontWeight: 'bold' },
  form: { padding: 20 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 10, marginBottom: 15 },
  imagePicker: { width: '100%', height: 180, backgroundColor: '#f0f0f0', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 20, overflow: 'hidden' },
  saveBtn: { backgroundColor: '#28a745', padding: 15, borderRadius: 10, alignItems: 'center' }
});