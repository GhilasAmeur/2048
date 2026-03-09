import { StyleSheet, TouchableOpacity, Text } from "react-native"

export const Fleche = ({dessin, texte, onPress}) =>{


    return (
        <TouchableOpacity style = {styles.fleche} onPress={onPress}>
            <Text>   {dessin}</Text>
         
        </TouchableOpacity>
    )
}

const styles =  StyleSheet.create({
fleche : {

}
})