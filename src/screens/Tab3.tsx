import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { DrawerActions } from '@react-navigation/native'

// Tab3 lives inside Tab (BottomTab) → Drawer
export default function Tab3({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab3</Text>

      {/* Jump to sibling tabs */}
      <Button title="⇄ Tab1" onPress={() => navigation.navigate('Tab1')} />
      <Button title="⇄ Tab2" onPress={() => navigation.navigate('Tab2')} />

      {/* Stack screens inside Tab1 */}
      <Button title="→ Stack2" onPress={() => navigation.navigate('Tab1', { screen: 'Stack2' })} />
      <Button title="→ Stack3" onPress={() => navigation.navigate('Tab1', { screen: 'Stack3' })} />

      {/* Up to Drawer — getParent() = Drawer navigator */}
      <Button title="↑ Drawer1" onPress={() => navigation.getParent()?.navigate('Drawer1')} />
      <Button title="↑ Drawer3" onPress={() => navigation.getParent()?.navigate('Drawer3')} />

      {/* Drawer control */}
      <Button title="☰ Open Drawer" onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
})