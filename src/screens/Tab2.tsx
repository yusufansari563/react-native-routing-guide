import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { DrawerActions } from '@react-navigation/native'

// Tab2 lives inside Tab (BottomTab) → Drawer
export default function Tab2({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab2</Text>

      {/* Jump to sibling tabs — getParent() = Tab navigator... but from Tab2 we ARE in Tab */}
      <Button title="⇄ Tab1" onPress={() => navigation.navigate('Tab1')} />
      <Button title="⇄ Tab3" onPress={() => navigation.navigate('Tab3')} />

      {/* Stack screens inside Tab1 */}
      <Button title="→ Stack1" onPress={() => navigation.navigate('Tab1', { screen: 'Stack1' })} />
      <Button title="→ Stack2" onPress={() => navigation.navigate('Tab1', { screen: 'Stack2' })} />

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