import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Stack1 from '../screens/Stack1';
import Stack2 from '../screens/Stack2';
import Stack3 from '../screens/Stack3';

const MyStack = createNativeStackNavigator();

export default function Stack() {
  return (
    <MyStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="Stack1"
    >
      <MyStack.Screen name="Stack1" component={Stack1} />
      <MyStack.Screen name="Stack2" component={Stack2} />
      <MyStack.Screen name="Stack3" component={Stack3} />
    </MyStack.Navigator>
  );
}
