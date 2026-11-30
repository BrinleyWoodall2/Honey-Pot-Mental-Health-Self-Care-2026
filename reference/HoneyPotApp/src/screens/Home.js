import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Home({ navigation }) {
  const [xp, setXp] = useState(0);

  const addXP = () => {
    let newXP = xp + 10;
    if (newXP >= 100) newXP = 0;
    setXp(newXP);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>XP: {xp}/100</Text>
      <TouchableOpacity style={styles.button} onPress={addXP}>
        <Text>Complete Task</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Journal')}>
        <Text>Journal</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Shop')}>
        <Text>Bear Shop</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Settings')}>
        <Text>Settings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'#E8F5D8'},
  title:{fontSize:20,marginBottom:20},
  button:{backgroundColor:'#F7D98A',padding:12,borderRadius:20,marginVertical:5,width:200,alignItems:'center'}
});
