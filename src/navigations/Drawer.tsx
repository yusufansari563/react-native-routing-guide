import { createDrawerNavigator } from '@react-navigation/drawer';
import Tab from './Tab';
import Dashboard from '../screens/Dashboard';
import Profile from '../screens/Profile';
import Summary from '../screens/Summary';

const MyDrawer = createDrawerNavigator();

// TabGroup header is hidden here — Tab navigator manages its own header
// (each tab screen shows the DrawerToggleButton via headerLeft)
// Dashboard/Profile/Summary are headerShown:false — they render their own back header
export default function DrawerNav() {
  return (
    <MyDrawer.Navigator initialRouteName="TabGroup">
      <MyDrawer.Screen
        name="TabGroup"
        component={Tab}
        options={{ headerShown: false, title: 'Home' }}
      />
      <MyDrawer.Screen
        name="Dashboard"
        component={Dashboard}
      />
      <MyDrawer.Screen
        name="Profile"
        component={Profile}
      />
      <MyDrawer.Screen
        name="Summary"
        component={Summary}
      />
    </MyDrawer.Navigator>
  );
}
