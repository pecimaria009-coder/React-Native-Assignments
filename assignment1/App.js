import { StatusBar } from 'expo-status-bar';
import { use, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [name, setName] = useState("");
  const [visible, setVisible] = useState(false);
  const [surprise, setSurprise] = useState(false);

  const onchange = (val) => {
    setName(val);
    setVisible(false);
    setSurprise(false);
  };

  const popName = () => {
    setVisible(true);
  };

  return (
    <View style={[styles.container, surprise && styles.surpriseStyle]}>
      <View style={{ display: 'flex', flexDirection: 'row',  alignItems: 'center', justifyContent: 'center'}}>
        <TextInput placeholder='Enter Name' value={name} onChangeText={onchange} style={styles.input}></TextInput>
        <TouchableOpacity style={styles.add} onPress={popName}>
          <Text style={{ textAlign: 'center', width: '100%', fontWeight: 'bold' }}>Add Me</Text>
        </TouchableOpacity>
      </View>
      {visible && <View style={styles.pop}>
        <Text style={{ textAlign: 'center', fontWeight: 'bold' }}>Hello, my name is</Text>
        <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 20 }}>{name}</Text>
      </View>}
      {surprise && <View style={styles.pop}>
        <Text style={{ textAlign: 'center', fontWeight: 'bold' }}>Hi {name}</Text>
        <Text style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 20 }}>NICE TO MEET YOU!</Text>
      </View>}
      <TouchableOpacity style={styles.surprise} onPress={setSurprise}>
        <Text style={{ textAlign: 'center', width: '100%', fontWeight: 'bold' }}>Surprise</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 50,
    marginHorizontal: 20,
    borderWidth: 2,
    borderColor: 'black',
    flex: 1,
    backgroundColor: '#eecfcfff',
    padding: 20,
    justifyContent: 'space-between'
  },
  input: {
    width: '50%',
    height: 40,
    backgroundColor: '#cab1b1ff',
    marginRight: 20,
    borderColor: 'black',
    borderWidth: 2,
  },
  add: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '30%',
    height: 40,
    backgroundColor: '#eb8b8bff',
    borderColor: 'black',
    borderWidth: 2,
  },
  surprise: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '30%',
    height: 40,
    backgroundColor: '#eb8b8bff',
    borderColor: 'black',
    borderWidth: 2,
    
  },
  pop: {
    backgroundColor: '#eb8b8bff',
    marginVertical: 'auto',
    height: '10%',
    borderRadius: 20,
    borderColor: 'black',
    borderWidth: 2,
  },
  surpriseStyle: {
    backgroundColor: 'white',
  },
});
