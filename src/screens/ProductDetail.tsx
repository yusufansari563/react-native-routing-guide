import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'

// Stack screen — no tab bar, no drawer icon (lives in RootStack above Drawer)
export default function ProductDetail({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Detail</Text>
      <Text style={styles.subtitle}>Stack screen · no tab bar · no drawer</Text>

      <Button title="→ Order Details" onPress={() => navigation.navigate('OrderDetails')} />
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
