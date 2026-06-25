import { StyleSheet, Text, View, Button } from 'react-native';
import React from 'react';

// Tab screen — drawer icon (☰) in header, tab bar always visible
export default function Home({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.subtitle}>
        Tab screen · drawer icon ✓ · tab bar ✓
      </Text>

      {/* Go to other tab screens */}
      <Button title="⇄ Posts" onPress={() => navigation.navigate('Posts')} />
      <Button
        title="⇄ History"
        onPress={() => navigation.navigate('History')}
      />
      <Button
        title="→ StackForm"
        onPress={() => navigation.navigate('StackForm')}
      />

      {/* Go to drawer-only screens (full screen, hides tab + drawer icon) */}
      <Button
        title="→ Dashboard (drawer)"
        onPress={() => navigation.navigate('Dashboard')}
      />
      <Button
        title="→ Profile (drawer)"
        onPress={() => navigation.navigate('Profile')}
      />
      <Button
        title="→ Summary (drawer)"
        onPress={() => navigation.navigate('Summary')}
      />

      {/* Go to stack screens (hides tab bar + drawer) */}
      <Button
        title="→ Product Detail (stack)"
        onPress={() => navigation.navigate('ProductDetail')}
      />
      <Button
        title="→ Order Details (stack)"
        onPress={() => navigation.navigate('OrderDetails')}
      />
      <Button
        title="→ Settings (stack)"
        onPress={() => navigation.navigate('Settings')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#888', marginBottom: 12 },
});
