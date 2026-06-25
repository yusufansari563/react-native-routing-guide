import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNav from './Drawer';
import ProductDetail from '../screens/ProductDetail';
import OrderDetails from '../screens/OrderDetails';
import Settings from '../screens/Settings';
import StackForm from '../screens/StackForm';

const Stack = createNativeStackNavigator();

// RootStack is the top-level navigator.
// Screens here (ProductDetail, OrderDetails, Settings) are truly full-screen —
// they sit ABOVE the Drawer, so the tab bar and drawer icon are both hidden.
export default function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainApp" component={DrawerNav} />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetail}
        options={{ headerShown: true, title: 'Product Detail' }}
      />
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetails}
        options={{ headerShown: true, title: 'Order Details' }}
      />
      <Stack.Screen
        name="Settings"
        component={Settings}
        options={{ headerShown: true, title: 'Settings' }}
      />
      <Stack.Screen
        name="StackForm"
        component={StackForm}
        options={{ title: 'Stack Form' }}
      />
    </Stack.Navigator>
  );
}
