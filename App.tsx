import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

const Button = ({ label, onPress, style }) => (
  <TouchableOpacity onPress={() => onPress(label)} style={[styles.btn, style]}>
    <Text style={styles.btnText}>{label}</Text>
  </TouchableOpacity>
);

export default function App() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const handlePress = key => {
    if (key === 'C') {
      setExpression('');
      setResult('');
      return;
    }

    if (key === '=') {
      try {
        const exp = expression.replace(/×/g, '*').replace(/÷/g, '/');

        const evaluated = Function(`return ${exp}`)();
        setResult(String(evaluated));
      } catch {
        setResult('Error');
      }
      return;
    }

    setExpression(expression + key);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar backgroundColor="#d3effa" barStyle="dark-content" />

      <View style={styles.calculator}>
        {/* Display */}
        <View style={styles.display}>
          <Text style={styles.displayExpression}>{expression}</Text>
          <Text style={styles.displayResult}>{result}</Text>
        </View>

        {/* Memory Row */}
        <View style={styles.row}>
          <Button label="mc" onPress={handlePress} style={styles.memBtn} />
          <Button label="m+" onPress={handlePress} style={styles.memBtn} />
          <Button label="m-" onPress={handlePress} style={styles.memBtn} />
          <Button label="mr" onPress={handlePress} style={styles.memBtn} />
        </View>

        {/* C row */}
        <View style={styles.row}>
          <Button label="C" onPress={handlePress} style={styles.opBtn} />
          <Button label="÷" onPress={handlePress} style={styles.opBtn} />
          <Button label="•" onPress={handlePress} style={styles.opBtn} />
          <Button label="×" onPress={handlePress} style={styles.opBtn} />
        </View>

        {/* Next rows */}
        <View style={styles.row}>
          <Button label="7" onPress={handlePress} />
          <Button label="8" onPress={handlePress} />
          <Button label="9" onPress={handlePress} />
          <Button label="-" onPress={handlePress} style={styles.opBtn} />
        </View>

        <View style={styles.row}>
          <Button label="4" onPress={handlePress} />
          <Button label="5" onPress={handlePress} />
          <Button label="6" onPress={handlePress} />
          <Button label="+" onPress={handlePress} style={styles.opBtn} />
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.lastRowsContainer}>
            <View style={styles.row}>
              <Button label="1" onPress={handlePress} />
              <Button label="2" onPress={handlePress} />
              <Button label="3" onPress={handlePress} />
            </View>

            <View style={styles.row}>
              <Button label="%" onPress={handlePress} />
              <Button label="0" onPress={handlePress} />
              <Button label="," onPress={handlePress} />
            </View>
          </View>

          <Button
            label="="
            onPress={handlePress}
            style={{
              ...styles.equalBtn,
              height: buttonSize * 2 + gap + 5,
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
const buttonSize = 70;
const gap = 10;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#d3effa',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  calculator: {
    width: '90%',
    backgroundColor: '#e8f8ff',
    padding: 15,
    marginTop: 200,
    borderRadius: 30,
  },

  display: {
    alignItems: 'flex-end',
    marginBottom: 30,
  },

  displayExpression: {
    fontSize: 30,
    color: '#000',
    fontWeight: '700',
  },

  displayResult: {
    fontSize: 20,
    marginTop: 2,
    color: '#6b7280',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  lastRowsContainer: {
    width: buttonSize * 3 + gap * 4,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  btn: {
    width: 70,
    height: 70,
    backgroundColor: '#b3d8e6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  btnText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000',
  },

  memBtn: {
    backgroundColor: '#94bbcb',
  },

  opBtn: {
    backgroundColor: '#94bbcb',
  },

  equalBtn: {
    width: buttonSize,
    backgroundColor: '#94bbcb',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
