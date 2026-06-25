import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DrawerToggleButton } from '@react-navigation/drawer';
import Home from '../screens/Home';
import Posts from '../screens/Posts';
import History from '../screens/History';

const MyTabs = createBottomTabNavigator();

export default function Tab() {
  return (
    <MyTabs.Navigator
      screenOptions={{
        headerShown: true,
        headerLeft: DrawerToggleButton,
      }}
    >
      <MyTabs.Screen name="Home" component={Home} options={{ title: 'Home' }} />
      <MyTabs.Screen name="Posts" component={Posts} options={{ title: 'Posts' }} />
      <MyTabs.Screen name="History" component={History} options={{ title: 'History' }} />
    </MyTabs.Navigator>
  );
}