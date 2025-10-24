import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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