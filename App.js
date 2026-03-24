
import { StyleSheet, Text, View } from 'react-native';
import { Grille } from './jeu/Grille';

export default function App() {
  return (
    <View style={styles.container}>
    
      <Grille />
    </View>
  );
}

const styles = StyleSheet.create({
 
  container: {
    flex: 1,
    //backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
