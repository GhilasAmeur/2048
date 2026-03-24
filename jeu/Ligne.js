import { View, StyleSheet } from "react-native"
import { Case } from "./Case"

export const Ligne = ({ligne}) =>{
    return(
        <View style ={styles.ligne}>

            {/* <Case valeur={2}/> */}
            {ligne.map(
               (valeur, index) =>
                <Case key = {index} valeur = {valeur}/>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
ligne:{
    flexDirection:'row',
    
}
})