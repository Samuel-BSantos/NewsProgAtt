import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";

import ListScreen from "./ListScreen";
import NewScreen from "./NewScreen";

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Feed" component={ListScreen} />
        <Stack.Screen name="Article" component={NewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;