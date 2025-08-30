import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View , ScrollView } from 'react-native';
import Card from './card';

export default function App() {
  
  interface Produto {
    id: number
    price: number
    image: String
    title: String
  }

  /* const listProdutos = [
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
    <ScrollView>
      <View style={styles.container}>
        {listProdutos.map((prod , i) => (
          <Card
            price={prod.price}
            id={i}
            img={prod.image}
            title={prod.title}
          ></Card>
        ))}
        <StatusBar style="auto" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  
});
