import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { styles } from './styles';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [data, setData] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        const saved = await AsyncStorage.getItem('@forms');
        if (saved) setData(JSON.parse(saved));
      };
      loadData();
    }, [])
  );

  const clearList = async () => {
    await AsyncStorage.removeItem('@forms');
    setData([]);
    setModalVisible(false);
  };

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

      <TouchableOpacity
        style={styles.clearButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.clearButtonText}>Limpar Lista</Text>
      </TouchableOpacity>

      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Tem certeza?</Text>
            <Text style={styles.modalSubtitle}>
              Isso vai apagar todos os cadastros.
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalConfirm}
                onPress={clearList}
              >
                <Text style={styles.modalConfirmText}>Apagar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}
