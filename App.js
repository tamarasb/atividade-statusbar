import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity} from 'react-native';

export default function App() {
  const [isHidden, setIsHidden] = useState(false)
  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor="#191970"
        style="light"
        hidden={isHidden}
      />
      <Text style={styles.title}>Change StatusBar</Text>
      <TouchableOpacity 
        style={[styles.buttonContainer, isHidden? styles.lightBg : styles.darkBg]}
        onPress={()=>{setIsHidden(!isHidden)}}
      >
        <Text style={[styles.buttonText, isHidden? styles.darkText : styles.lightText]}>
          {isHidden? 'Show': 'Hide'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontSize:24
  },
  buttonContainer:{
    paddingHorizontal:20,
    paddingVertical:10,
    borderRadius:10,
    marginVertical:10,
    borderColor:'#191970',
    borderWidth:2
  },
  darkBg:{
    backgroundColor:'#191970',
  },
  lightBg:{
    backgroundColor:'#ffffff',
  },
  buttonText:{
    fontSize:16,
    fontWeight:'700'
  },
  lightText:{
    color:'#ffffff',
  },
  darkText:{
    color:'#191970',
  }
});
