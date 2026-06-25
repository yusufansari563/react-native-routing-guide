import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Tab1 from '../screens/Tab1';
import Stack1 from '../screens/Stack1';
import Stack2 from '../screens/Stack2';
import Stack3 from '../screens/Stack3';
import StackForm from '../screens/StackForm';

const MyStack = createNativeStackNavigator();

// This stack lives INSIDE the Tab1 tab so the tab bar stays visible throughout
export default function Tab1Stack() {
  return (
    <MyStack.Navigator initialRouteName="Tab1Home" screenOptions={{ headerShown: true }}>
      <MyStack.Screen name="Tab1Home" component={Tab1} options={{ title: 'Tab 1' }} />
      <MyStack.Screen name="Stack1" component={Stack1} options={{ title: 'Stack 1' }} />
      <MyStack.Screen name="Stack2" component={Stack2} options={{ title: 'Stack 2' }} />
      <MyStack.Screen name="Stack3" component={Stack3} options={{ title: 'Stack 3' }} />
      <MyStack.Screen name="StackForm" component={StackForm} options={{ title: 'Stack Form' }} />
    </MyStack.Navigator>
  );
}
