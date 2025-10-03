import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider } from "react-redux";
import AddUser from "./src/screens/AddUser";
import UserDetails from "./src/screens/UserDetails";
import UserList from "./src/screens/UserList";
import { store } from "./src/store/store";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="UserList" component={UserList} options={{ title: "Users" }} />
          <Stack.Screen name="UserDetails" component={UserDetails} />
          <Stack.Screen name="AddUser" component={AddUser} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
