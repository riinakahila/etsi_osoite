import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, View, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { useEffect } from 'react';
import { useState } from 'react';

export default function App() {

  const [location, setLocation] = useState(null);
  const [cordinates, setCordinates] = useState(null);
  const [osoite, setOsoite] = useState("");


 useEffect(() => {
  (async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('No permission to get location')
      return;
    }
    let location = await Location.getCurrentPositionAsync({});
    setLocation(location);
    console.log(location);
  })();
}, []);

  const buttonPressed = async () => {
     try {
      const response = await fetch(
        `https://geocode.maps.co/search?q=${encodeURIComponent(osoite)}&api_key=68cfb4cc0d982451807653jkbd4ddf5`
      );
      const data = await response.json();
       if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        setCordinates({ latitude: lat, longitude: lon });
    }
    }  catch (error) {
    console.log("Virhe osoitteen haussa:", error);
  }
  
  
  return (
    <View style={styles.container}>
      <Text>Etsi osoite</Text>
      <TextInput placeholder='Syötä osoite'
        onChangeText={osoite => setOsoite(osoite)} 
        value={osoite} />
      <Button onPress={buttonPressed} title="Show"/>
      <StatusBar style="auto" />
      <MapView
        style={{ width: '100%', height: '60%' }} 
        
        region={{
        latitude: cordinates ? cordinates.latitude : 60.200692,
        longitude: cordinates ? cordinates.longitude : 24.934302,
        latitudeDelta: 0.0322,
        longitudeDelta: 0.0221,
      }}>
        {cordinates && (
  <Marker
    coordinate={cordinates}
      title={osoite} 
    />
        )}
</MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
}
