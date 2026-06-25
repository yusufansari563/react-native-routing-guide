# Navigation Guide — Never Struggle Again

## The One Golden Rule

> There must be **exactly ONE `<NavigationContainer>`** in your entire app.
> It lives in `App.tsx`. Every other navigator file just exports its `.Navigator`.

---

## App Architecture

```
App.tsx
└── NavigationContainer          ← the ONE container
    └── RootStack (NativeStack)  ← top-level, headerShown: false
        ├── MainApp → DrawerNav  ← initial screen (Drawer.tsx)
        │   ├── TabGroup → Tab   ← initial drawer screen (Tab.tsx), headerShown: false in Drawer
        │   │   Tab has: headerLeft = DrawerToggleButton (☰ always in header)
        │   │   ├── Home     [tab bar ✓  drawer icon ✓]
        │   │   ├── Posts    [tab bar ✓  drawer icon ✓]
        │   │   └── History  [tab bar ✓  drawer icon ✓]
        │   ├── Dashboard  [full screen — no tab bar ✗  no drawer icon ✗  custom back header]
        │   ├── Profile    [full screen — no tab bar ✗  no drawer icon ✗  custom back header]
        │   └── Summary    [full screen — no tab bar ✗  no drawer icon ✗  custom back header]
        ├── ProductDetail  [stack — no tab bar ✗  no drawer ✗  NativeStack back arrow]
        ├── OrderDetails   [stack — no tab bar ✗  no drawer ✗  NativeStack back arrow]
        └── Settings       [stack — no tab bar ✗  no drawer ✗  NativeStack back arrow]
```

---

## Which files have NavigationContainer?

| File                       | NavigationContainer? | Navigator type               |
|----------------------------|----------------------|------------------------------|
| App.tsx                    | ✅ YES (only here)   | —                            |
| navigations/RootStack.tsx  | ❌ NO                | createNativeStackNavigator   |
| navigations/Drawer.tsx     | ❌ NO                | createDrawerNavigator        |
| navigations/Tab.tsx        | ❌ NO                | createBottomTabNavigator     |

---

## Screen behaviour rules

| Screen type  | Tab bar | Drawer icon (☰) | How achieved |
|---|---|---|---|
| Tab screens (Home/Posts/History) | ✅ visible | ✅ visible | Live inside Tab navigator; Tab has `headerLeft: DrawerToggleButton` |
| Drawer screens (Dashboard/Profile/Summary) | ❌ hidden | ❌ hidden | Live inside Drawer (not Tab); `headerShown: false`; own back button |
| Stack screens (ProductDetail/OrderDetails/Settings) | ❌ hidden | ❌ hidden | Live in RootStack above Drawer; NativeStack pushes over everything |

---

## How to Navigate from Anywhere

### Same navigator — just use the screen name
```tsx
navigation.navigate('Posts');         // Home → Posts (same Tab)
navigation.navigate('Dashboard');     // any screen → Dashboard (bubbles up to Drawer)
navigation.navigate('ProductDetail'); // any screen → ProductDetail (bubbles up to RootStack)
```

> **React Navigation 6+ bubble rule:** `navigate('ScreenName')` searches the current navigator first,
> then bubbles up through parent navigators until it finds the screen. You rarely need `getParent()`.

### Go to a specific nested screen
```tsx
// From a Drawer screen → land on Posts tab directly
navigation.navigate('TabGroup', { screen: 'Posts' });
```

### Go back
```tsx
navigation.goBack();      // one step back
navigation.popToTop();    // to first screen in current stack
```

### Open / close Drawer from anywhere
```tsx
import { DrawerActions } from '@react-navigation/native';

navigation.dispatch(DrawerActions.openDrawer());
navigation.dispatch(DrawerActions.toggleDrawer());
```

### Navigate and clear history (can't press back)
```tsx
import { CommonActions } from '@react-navigation/native';

navigation.dispatch(
  CommonActions.reset({
    index: 0,
    routes: [{ name: 'MainApp' }],
  })
);
```

### Use navigation anywhere without prop drilling
```tsx
import { useNavigation } from '@react-navigation/native';

export default function MyButton() {
  const navigation = useNavigation<any>();
  return (
    <Button
      title="Go to Settings"
      onPress={() => navigation.navigate('Settings')}
    />
  );
}
```

---

## Quick Cheat Sheet

| Goal | Code |
|---|---|
| Same navigator | `navigation.navigate('ScreenName')` |
| Any screen anywhere | `navigation.navigate('ScreenName')` — bubbles up automatically |
| Specific nested tab | `navigation.navigate('TabGroup', { screen: 'Posts' })` |
| Open Drawer | `navigation.dispatch(DrawerActions.openDrawer())` |
| Go back | `navigation.goBack()` |
| Reset history | `navigation.dispatch(CommonActions.reset(...))` |
| No prop drilling | `const navigation = useNavigation<any>()` |