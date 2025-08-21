import React from 'react';
import { View, Text, Button, FlatList, Alert } from 'react-native';
import axios from 'axios';

export default function CarritoScreen({ navigation, carrito, setCarrito, usuarioId }) {
  const realizarPedido = async () => {
    try {
      await axios.post('http://localhost:3000/api/pedidos', {
        usuario_id: usuarioId,
        productos: carrito.map(p => ({ producto_id: p.id, cantidad: p.cantidad })),
        estado: 'pendiente',
        fecha: new Date().toISOString()
      });
      setCarrito([]);
      Alert.alert('Pedido realizado');
      navigation.navigate('Historial');
    } catch (error) {
      Alert.alert('Error al realizar pedido');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={carrito}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 10 }}>
            <Text>{item.nombre} x {item.cantidad}</Text>
            <Text>Precio: ${item.precio}</Text>
          </View>
        )}
      />
      <Button title="Realizar pedido" onPress={realizarPedido} disabled={carrito.length === 0} />
    </View>
  );
}
