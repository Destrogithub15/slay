import {View , Text , Button} from "react-native";
import {useState} from "react";
import styles from "./styles.js";

export default function () {

  const [count , setCount] = useState(0);

  return(
    <View style={styles.container}>
      <Text style={styles.counterText}>Count : {count}</Text>
      <Button title="+1" onPress={()=>setCount(count+1)}/>
        <Button title="Reset" onPress={()=>setCount(0)}/>

    </View>
  );
}