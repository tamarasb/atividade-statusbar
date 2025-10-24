import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar 
        backgroundColor="#191970"
        style="light" 
      />
      <Text style={styles.title}>Hide StatusBar</Text>
      <TouchableOpacity 
        style={styles.buttonContainer}
      >
        <Text style={styles.buttonText}>Hide</Text>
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
    backgroundColor:'#191970',
    paddingHorizontal:20,
    paddingVertical:10,
    borderRadius:10,
    marginVertical:10,
  },
  buttonText:{
    color:'#ffffff',
    fontSize:16,
    fontWeight:'700'
  }
});
