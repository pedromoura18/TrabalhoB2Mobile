import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { styles } from './styles';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [data, setData] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        const saved = await AsyncStorage.getItem('@forms');
        if (saved) setData(JSON.parse(saved));
      };
      loadData();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastros</Text>

      <FlatList
        data={data}
        keyExtractor={(item, index) => String(index)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.itemText}>Nome: {item.nome}</Text>
            <Text style={styles.itemText}>Email: {item.email}</Text>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Form' as never)}
      >
        <Text style={styles.buttonText}>Novo Cadastro</Text>
      </TouchableOpacity>
    </View>
  );
}
