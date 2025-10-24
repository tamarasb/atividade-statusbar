import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity} from 'react-native';

const hidden = 0

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor="#191970"
        style="light" 
      />
      <Text style={styles.title}>Change StatusBar</Text>
      <TouchableOpacity 
        style={[styles.buttonContainer, hidden? styles.darkBg : styles.lightBg]}
      >
        <Text style={[styles.buttonText, hidden? styles.lightText : styles.darkText]}>Hide</Text>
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
  },
  darkBg:{
    backgroundColor:'#191970',
  },
  lightBg:{
    backgroundColor:'#ffffff',
    borderColor:'#191970',
    borderWidth:2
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
