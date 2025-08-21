import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import axios from 'axios';

export default function HistorialScreen({ usuarioId }) {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:3000/api/pedidos/${usuarioId}`)
      .then(res => setPedidos(res.data));
  }, [usuarioId]);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontWeight: 'bold', fontSize: 18 }}>Historial de pedidos</Text>
      <FlatList
        data={pedidos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 10 }}>
            <Text>Pedido #{item.id}</Text>
            <Text>Estado: {item.estado}</Text>
            <Text>Fecha: {new Date(item.fecha).toLocaleString()}</Text>
            <Text>Productos: {JSON.stringify(item.productos)}</Text>
          </View>
        )}
      />
    </View>
  );
}
