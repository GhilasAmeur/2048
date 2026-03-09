import { useEffect, useState } from "react";
import { View, StyleSheet, Text, Pressable } from "react-native";
import { Ligne } from "./Ligne";
import { Fleche } from "./Fleche";

export const Grille = () => {

  const [grille, setGrille] = useState([
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ]);

  const [score, setScore] = useState(0)

  useEffect(() => {

    const index1 = Math.floor(Math.random() * grille.length);
    const index2 = Math.floor(Math.random() * grille.length);
    const case1 = Math.floor(Math.random() * grille[index1].length)
    const case2 = Math.floor(Math.random() * grille[index2].length);
     const caseVides = [];
    const copieGrille = grille.map((ligne) => [...ligne]);

    copieGrille[index1][case1] = 2;   

    if(index1 !== index2 || case1 !== case2){

      copieGrille[index2][case2] = 2
    }   

    if(index1 === index2 && case1 === case2){

        for(let i =0 ; i<grille.length ; i ++){

          for(let j =0; j< grille[i].length ; j++){
              if(copieGrille[i][j] === 0){
                caseVides.push({i,j})
              }
          }


        }
        
          const index = Math.floor(Math.random() * caseVides.length);
          const { i, j } = caseVides[index];
          copieGrille[i][j] = 2;
    }
       
    setGrille(copieGrille)
    

  }, []);

  const bougerAGauche = () =>{

    

  }

  return (
    <View>
      <Text>Score : {score}</Text>
      <Text>Meilleir Score :</Text>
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
});
