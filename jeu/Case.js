import { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";

export const Case = ({ valeur }) => {

  const bgColors = {
    0: "#cacec9be",
    2: "#f59a9a",
    4: "#b0c7f6",
    8: "#e1ef99",
    16: "#f4b7e9",
    32: "#7fdeef",
    64: "#f5ac3f",
    128: "#9faa27",
    256: "#b8288d",
  };
  


    const bgColor = bgColors[valeur]
    const textBgColor = valeur <= 8 ? '#d85e5eff' : '#5c5151ff'

  return (

   
    <View style={[styles.case, {backgroundColor : bgColor}]}>
{valeur !== 0 && <Text style={[styles. chiffre, {color : textBgColor}]}>{valeur}</Text>}
     
    </View>
  );
};

const styles = StyleSheet.create({
case : {

    height : 80,
    width : 80,
    margin : 4,
    justifyContent : 'center',
    alignItems : 'center',
        
},
chiffre : {
fontSize : 30,
fontWeight:'bold',
color : '#f1dedeff'

}
})