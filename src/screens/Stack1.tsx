import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { DrawerActions } from '@react-navigation/native'

// Stack1 lives inside Tab1Stack (NativeStack) → Tab (BottomTab) → Drawer
export default function Stack1({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Stack1</Text>

      {/* Same stack (tab bar stays visible) */}
      <Button title="→ Stack2" onPress={() => navigation.navigate('Stack2')} />
      <Button title="→ Stack3" onPress={() => navigation.navigate('Stack3')} />
      <Button title="← Go Back" onPress={() => navigation.goBack()} />

      {/* Jump to sibling tabs — getParent() = Tab navigator */}
      <Button title="⇄ Tab2" onPress={() => navigation.getParent()?.navigate('Tab2')} />
      <Button title="⇄ Tab3" onPress={() => navigation.getParent()?.navigate('Tab3')} />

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