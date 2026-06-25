import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'

// Stack screen — no tab bar, no drawer icon (lives in RootStack above Drawer)
export default function OrderDetails({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Details</Text>
      <Text style={styles.subtitle}>Stack screen · no tab bar · no drawer</Text>

      <Button title="→ Product Detail" onPress={() => navigation.navigate('ProductDetail')} />
      <Button title="→ Settings" onPress={() => navigation.navigate('Settings')} />
      <Button title="← Go Back" onPress={() => navigation.goBack()} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#888', marginBottom: 12 },
})
