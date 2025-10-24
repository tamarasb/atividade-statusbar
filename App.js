import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Text, View, TouchableOpacity} from 'react-native';
import { styles } from './styles';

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