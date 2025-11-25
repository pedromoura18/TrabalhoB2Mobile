import React from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';

import { styles } from './styles';

export default function FormScreen() {
  const navigation = useNavigation();

  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      nome: '',
      email: '',
    }
  });

  const handleSave = async (formData: any) => {
    const saved = await AsyncStorage.getItem('@forms');
    const list = saved ? JSON.parse(saved) : [];

    const updatedList = [...list, formData];
    await AsyncStorage.setItem('@forms', JSON.stringify(updatedList));

    reset();
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome</Text>

      <Controller
        control={control}
        name="nome"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Digite o nome"
            value={value}
            onChangeText={onChange}
          />
        )}
      />

      <Text style={styles.label}>Email</Text>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Digite o email"
            value={value}
            onChangeText={onChange}
          />
        )}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit(handleSave)}
      >
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}
