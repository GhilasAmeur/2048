import { useEffect, useState } from "react";
import { View, StyleSheet, Text, Pressable } from "react-native";
import { Ligne } from "./Ligne";
import { Fleche } from "./Fleche";
import { Score } from "./Score";
export const Grille = () => {

  const [grille, setGrille] = useState([
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ]);

  const [score, setScore] = useState(0);
   const [meilleurScore, setMeilleurScore] = useState(0);

  useEffect(() => {

    const ligne1 = Math.floor(Math.random() * grille.length)
     const ligne2 = Math.floor(Math.random() * grille.length);

     const copyGrille = [...grille]
      copyGrille[ligne1][ligne2] = 2;  

    //setGrille(copyGrille)





    // const index1 = Math.floor(Math.random() * grille.length);
    // const index2 = Math.floor(Math.random() * grille.length);
    // const case1 = Math.floor(Math.random() * grille[index1].length)
    // const case2 = Math.floor(Math.random() * grille[index2].length);

    // const caseVides = [];
    // const copieGrille = grille.map((ligne) => [...ligne]);

    // copieGrille[index1][case1] = 2;   

    // if(index1 !== index2 || case1 !== case2){

    //   copieGrille[index2][case2] = 2
    // }   

    // if(index1 === index2 && case1 === case2){

    //     for(let i =0 ; i<grille.length ; i ++){

    //       for(let j =0; j< grille[i].length ; j++){
    //           if(copieGrille[i][j] === 0){
    //             caseVides.push({i,j})
    //           }
    //       }

    //     }
        
    //       const index = Math.floor(Math.random() * caseVides.length);
    //       const { i, j } = caseVides[index];
    //       copieGrille[i][j] = 2;
    // }
       
    // setGrille(copieGrille)
    

  }, []);

  const bougerAGauche = () =>{}

  return (
    <View>
    
     <View style = {styles.vu}>
      <Text style = {styles.score}>Score : {score}</Text>
     </View>
      <Text>Meilleir Score : {meilleurScore}</Text>
      <View style={styles.grille}>
        {grille.map((ligne, index) => (
          <Ligne key={index} ligne={ligne} />
        ))}
      </View>
      <Fleche />
      <Fleche />
      <Fleche />
      <Fleche />
    </View>
  );
};
const styles = StyleSheet.create({
  grille: {
    backgroundColor: "gray",
  },

  vu: {
    backgroundColor: "#f2f2f2", 
    height: 50,
    borderRadius: 10, 
    justifyContent: "center", 
    alignItems: "center", 
    margin: 10, 
  
    borderWidth: 1,
    borderColor: "#dcdde1", 
  },

  score : {
    fontSize : 25,
    color : 'rgba(24, 30, 30, 0.48)'
  }
});
