import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const Jaguar = () => {
  const [text, setText] = useState('Hello World!');
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        defaultValue="Hello World!"
        onChangeText={newText => setText(newText)}
      />
      <Text style={styles.text}>
        {text
          .split(' ')
          .map(word => word && '🐆')
          .join(' ')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  text: {
    padding: 10,
    fontSize: 42,
  },
});

export default Jaguar;