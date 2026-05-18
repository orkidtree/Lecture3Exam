// @ts-nocheck
import React, { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet } from 'react-native';

export default function App() {
    const [name, setName] = useState('');

    return (
        <View style={styles.screen}>
            <Image
                source={require('./pfp.jpg')}
                style={styles.photo}
      />
            <TextInput
                placeholder='Type your name...'
                onChangeText={setName}
                style={{
                    height: 40,
                    margin: 12,
                    borderWidth: 1,
                    padding: 10,
                    width: 200,
                }}
            />
            <Text style={{ fontSize: 24 }}>Hello, {name}!</Text>    
        </View>
    );
}

// I edited the styles to be in a separate variable, so that it is easier to read and maintain. 05/18/2026
const styles = StyleSheet.create({
    screen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    photo: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
    name: { fontSize: 24, fontWeight: 'bold', marginTop: 12 },
    bio: { fontSize: 16, color: 'gray', marginTop: 8 },
});