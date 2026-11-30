import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';

export default function Journal() {
  const [text, setText] = useState('');

  const crisisCheck = (entry) => {
    const phrases = ['suicide','kill myself','i want to die','end it'];
    for (let p of phrases) {
      if (entry.toLowerCase().includes(p)) {
        Alert.alert('Support', 'You deserve support. US: 988');
        return;
      }
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Write your thoughts..."
        value={text}
        onChangeText={setText}
        style={styles.input}
        multiline
      />
      <TouchableOpacity style={styles.button} onPress={() => crisisCheck(text)}>
        <Text>Save Entry</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:'#FFF6E2'},
  input:{backgroundColor:'#fff',padding:12,borderRadius:12,height:150,marginBottom:10},
  button:{backgroundColor:'#F7D98A',padding:12,borderRadius:20,alignItems:'center'}
});
