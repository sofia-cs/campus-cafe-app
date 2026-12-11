import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import MenuCard from '../components/MenuCard';
const menu = [
  {id:'1', name:'Chiken Burger', price:400, details: 'Crispy chicken with sauce'},
  {id:'2', name:'Fries', price:150},
  {id:'3', name:'Chiken Nuggets', price:350},
  {id:'4', name:'Coffee', price:450},
  {id:'5', name:'Cold Drink', price:120, details: '300 ml bottle'},
];
export default function Index(){
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAdd = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  }; 
  return(
    <View style= {styles.container}>
     <Text style={styles.cafeName}> Campus Cafe </Text> 
     <Text style= {styles.count}> {menu.length} items on the menu </Text>

     <FlatList
        data= {menu}
        keyExtractor={(item) => item.id }
        renderItem={ ({item}) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item.price)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>  No items found </Text>}
     />

     <Text style={styles.summary}>Items: {count}</Text>
      <Text style={styles.summary}>Total: Rs. {total}</Text>
      <Button title="Clear Order" onPress={handleClear} />

    </View>
  );
}

const styles= StyleSheet.create({
  container:{flex:1,  padding:20, paddingTop:50},
  cafeName:{ fontSize: 28, fontWeight:'bold'},
  count:{ fontSize:16, marginVertical:10},
  item:{ fontSize:18, marginBottom:8},
  empty:{ fontSize:18, color:'red'},
  summary: { fontSize: 18, fontWeight: 'bold', marginTop: 9 },

});
