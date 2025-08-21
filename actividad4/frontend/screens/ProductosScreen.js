import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import axios from 'axios';

export default function ProductosScreen({ navigation, carrito, setCarrito }) {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/productos')
      .then(res => setProductos(res.data));
  }, []);

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, { ...producto, cantidad: 1 }]);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Ver Carrito" onPress={() => navigation.navigate('Carrito')} />
      <FlatList
        data={productos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>{item.nombre}</Text>
            <Text>{item.descripcion}</Text>
            <Text>Precio: ${item.precio}</Text>
            <Text>Stock: {item.stock}</Text>
            <Button title="Agregar al carrito" onPress={() => agregarAlCarrito(item)} />
          </View>
        )}
      />
    </View>
  );
}
