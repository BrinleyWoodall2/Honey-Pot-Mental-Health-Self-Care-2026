import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Onboarding({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to HoneyPot</Text>
      <Text style={styles.subtitle}>This app supports emotional regulation.</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Home')}>
        <Text>Begin</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'#E8F5D8'},
  title:{fontSize:24,fontWeight:'bold',marginBottom:10},
  subtitle:{marginBottom:20},
  button:{backgroundColor:'#F7D98A',padding:12,borderRadius:20}
});
