import {View, StyleSheet, Button, Text} from 'react-native';
import { useState } from 'react';

export default function App() {

  const [agua, setAgua] = useState<number>(0);

  const [darkMode, setDarkMode] = useState<boolean>(false);

  const [meta, setMeta] = useState<number>(2000);

  function adicionarAgua(): void{
    setAgua(agua + 250);
  }

  function removerAgua(): void{
    if (agua >= 250){
      setAgua(agua - 250);
    }
  }

  function resetarContador(): void{
    setAgua(0);
  }

  return (

    <View style={[

      styles.container,

      darkMode ? styles.darkContainer : styles.lightContainer,

      agua >= meta ? styles.metaAtingida : null

    ]}>

      <Text style={[

        styles.titulo,

        darkMode ? styles.darkText : styles.lightText

      ]}>

        Controle de Agua

      </Text>

      <Text style={[

        styles.valor,

        darkMode ? styles.darkText : styles.lightText

      ]}>

        {agua} ml

      </Text>

      <Text style={[

        darkMode ? styles.darkText : styles.lightText

      ]}>

        Meta diária: {meta} ml

      </Text>

      <Button
        title="Beber Água"
        onPress={adicionarAgua}
        color={darkMode ? '#ee00ff' : 'blue'}
      />

      <Button
        title="Remover Água"
        onPress={removerAgua}
        color={darkMode ? '#cb28fd' : 'blue'}
      />

      <Button
        title="Trocar Tema"
        onPress={() => setDarkMode(!darkMode)}
        color={darkMode ? '#999999' : 'blue'}
      />

      <Button
        title="Resetar"
        onPress={resetarContador}
        color="red"
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  valor: {
    fontSize: 48,
  },

  darkContainer: {
    backgroundColor: '#333',
  },

  lightContainer: {
    backgroundColor: '#ff86df',
  },

  metaAtingida: {
    backgroundColor: '#e130d5',
  },

  darkText: {
    color: '#fff',
  },

  lightText: {
    color: '#000',
  },

});