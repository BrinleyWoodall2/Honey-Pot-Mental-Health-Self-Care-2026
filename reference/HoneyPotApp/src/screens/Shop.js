import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Shop() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bear Shop</Text>
      <Text>Customize your bear soon.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'#E8F5D8'},
  title:{fontSize:20,marginBottom:10}
});
