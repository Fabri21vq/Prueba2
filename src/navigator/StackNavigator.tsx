import { createStackNavigator } from '@react-navigation/stack';
import { Screen1 } from '../screen/Screen1';


const Stack = createStackNavigator();

export const StackNavigator = () => {
    return (
    <Stack.Navigator
        screenOptions={{
            cardStyle: {
                backgroundColor: '#9ECAD6'
            }
        }}>
        <Stack.Screen name="Pantalla1" options={{ headerShown: false }}component={Screen1}/>
        
    </Stack.Navigator>
    );
}