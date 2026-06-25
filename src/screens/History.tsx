import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'

// Tab screen — drawer icon (☰) in header, tab bar always visible
export default function History({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>History</Text>
      <Text style={styles.subtitle}>Tab screen · drawer icon ✓ · tab bar ✓</Text>

      {/* Go to other tab screens */}
      <Button title="⇄ Home" onPress={() => navigation.navigate('Home')} />
      <Button title="⇄ Posts" onPress={() => navigation.navigate('Posts')} />

      {/* Go to drawer-only screens */}
      <Button title="→ Summary (drawer)" onPress={() => navigation.navigate('Summary')} />
      <Button title="→ Dashboard (drawer)" onPress={() => navigation.navigate('Dashboard')} />

      {/* Go to stack screens (hides tab bar + drawer) */}
      <Button title="→ Settings (stack)" onPress={() => navigation.navigate('Settings')} />
      <Button title="→ Product Detail (stack)" onPress={() => navigation.navigate('ProductDetail')} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#888', marginBottom: 12 },
})
