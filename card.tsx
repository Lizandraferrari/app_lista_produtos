import React from 'react'
import { StyleSheet, Text, View , Image } from 'react-native';

export default function Card ({id , img , title , price}){

    return(
        <View style={styles.listItem} key={id}>
            <Image source={{ uri: img }} style={styles.imagem}/>
            <Text style={styles.titulo}>
              {title}
            </Text>
            <Text style={styles.preco}>
              R$ {price.toFixed(2).replace('.' , ',')}
            </Text>
          </View>
    )
}

const styles = StyleSheet.create({
  listItem: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#ffb3b3ff',
    borderRadius: 10,
    margin: 15,
    alignContent: 'center',
    alignItems: 'center',
    flexWrap: 'nowrap',
    shadowColor: 'grey',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 5,
    shadowRadius: 5,
    elevation: 5
  },
  titulo: {
    width: '50%',
    fontSize: 16,
    fontWeight: 'bold',
    margin: 10
  },
  imagem: {
    width: 50,
    height: 50
  },
  preco: {
    fontSize: 14,
    margin: 10,
    fontWeight: 'bold',
    color: 'green'
  }
})