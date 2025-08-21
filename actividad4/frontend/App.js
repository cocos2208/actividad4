import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import ProductosScreen from './screens/ProductosScreen';
import CarritoScreen from './screens/CarritoScreen';
import HistorialScreen from './screens/HistorialScreen';

const Stack = createStackNavigator();

export default function App() {
  const [carrito, setCarrito] = useState([]);
  const [usuarioId, setUsuarioId] = useState(1); // Simulado

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Productos">
          {props => <ProductosScreen {...props} carrito={carrito} setCarrito={setCarrito} />}
        </Stack.Screen>
        <Stack.Screen name="Carrito">
          {props => <CarritoScreen {...props} carrito={carrito} setCarrito={setCarrito} usuarioId={usuarioId} />}
        </Stack.Screen>
        <Stack.Screen name="Historial">
          {props => <HistorialScreen {...props} usuarioId={usuarioId} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
