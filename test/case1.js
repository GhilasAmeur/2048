
import { StyleSheet } from "react-native";
export const Case2 = ({valeur}) => {

    bgColor = {
      0: "#111",
      2: "#222",
      4: "#444",
      8: "#888",
      16: "#161616",
      32: "#323232",
      64: "#646464",
      128: "#128488",
      256: "#161256",
    };

    return (
        <View style = {styles.vu}>
            {valeur !== 0 &&  <Text>{valeur}</Text>}
        </View>
    )

}

const styles = StyleSheet.create({
    vu : {
        height : 100,
        width : 100
    }
    
})