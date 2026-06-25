import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { DrawerActions } from '@react-navigation/native'

// Tab1 lives inside Tab1Stack (NativeStack) → Tab (BottomTab) → Drawer
export default function Tab1({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab1</Text>

      {/* Go deeper into the stack (tab bar stays visible) */}
      <Button title="→ Stack1" onPress={() => navigation.navigate('Stack1')} />
      <Button title="→ Stack2" onPress={() => navigation.navigate('Stack2')} />
      <Button title="→ Stack3" onPress={() => navigation.navigate('Stack3')} />
      <Button title="→ StackForm" onPress={() => navigation.navigate('StackForm')} />

      {/* Jump to sibling tabs — getParent() = Tab navigator */}
      <Button title="⇄ Jump to Tab2" onPress={() => navigation.getParent()?.navigate('Tab2')} />
      <Button title="⇄ Jump to Tab3" onPress={() => navigation.getParent()?.navigate('Tab3')} />

      {/* Up to Drawer — getParent()?.getParent() = Drawer navigator */}
      <Button title="↑ Drawer1" onPress={() => navigation.getParent()?.getParent()?.navigate('Drawer1')} />
      <Button title="↑ Drawer2" onPress={() => navigation.getParent()?.getParent()?.navigate('Drawer2')} />

      {/* Drawer control */}
      <Button title="☰ Open Drawer" onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
})