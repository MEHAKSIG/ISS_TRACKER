import 'react-native-gesture-handler';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from "./screens/Home";
import IssLocationScreen from "./screens/IssLocation";
import MeteorScreen from "./screens/Meteors";
import Updates from './screens/Updates';
import Contact from './screens/contacts';
const Stack = createStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        {/* Home Screen with no header */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{
            headerShown: false,
          }} 
        />
        
        {/* Other screens with default header (back button included) */}
        <Stack.Screen 
          name="IssLocation" 
          component={IssLocationScreen} 
          options={{ title: 'ISS Location' }} 
        />
        
        <Stack.Screen 
          name="Meteors" 
          component={MeteorScreen} 
          options={{ title: 'Meteors' }} 
        />
        
        <Stack.Screen 
          name="Updates" 
          component={Updates} 
          options={{ title: 'Updates' }} 
        />
         <Stack.Screen 
          name="Contact" 
          component={Contact} 
          options={{ title: 'Contact' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
