import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  
  interface Produto {
    id: number
    price: number
    image: String
    title: String
  }

  /*const listProdutos = [
    {
      "nome" : "mousse de maracuja" , 
      "preco" : 12.50
    },
    {
      "nome" : "brownie" , 
      "preco" : 10.00
    },
    {
      "nome" : "pavê de brigadeiro" , 
      "preco" : 12.00
    },
  ]
  */
  
  useEffect(() => {
    carregaProdutos()
  } , [])

  const carregaProdutos = async () => {
    const response = await fetch('https://fakestoreapi.com/products')
    const data = await response.json()
    setListProdutos(data)
  }
  const [listProdutos , setListProdutos] = useState<Produto[]>([])

  return (
    <View style={styles.container}>
      {listProdutos.map((prod , i) => (
        <View style={styles.listItem}>
          <Text
          key={i}>
            {prod.title}
          </Text>
          <Text>
            {prod.price}
          </Text>
        </View>
      ))}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffb3b3ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listItem: {
    flexDirection: 'row',
    gap: 10 ,
    padding: 5
  }
});
