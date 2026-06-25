import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { DrawerActions } from '@react-navigation/native'

export default function Drawer2({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Drawer2</Text>

      {/* Same drawer */}
      <Button title="→ Drawer1" onPress={() => navigation.navigate('Drawer1')} />
      <Button title="→ Drawer3" onPress={() => navigation.navigate('Drawer3')} />

      {/* Go to Tab2 / Tab3 */}
      <Button title="→ Tab2" onPress={() => navigation.navigate('TabGroup', { screen: 'Tab2' })} />
      <Button title="→ Tab3" onPress={() => navigation.navigate('TabGroup', { screen: 'Tab3' })} />

      {/* Go to Stack screens (nested inside Tab1) */}
      <Button title="→ Stack1" onPress={() => navigation.navigate('TabGroup', { screen: 'Tab1', params: { screen: 'Stack1' } })} />
      <Button title="→ Stack3" onPress={() => navigation.navigate('TabGroup', { screen: 'Tab1', params: { screen: 'Stack3' } })} />

      {/* Drawer control */}
      <Button title="☰ Open Drawer" onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
})