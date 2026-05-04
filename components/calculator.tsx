import {StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '@/utils/colors'
import Button from './Button'

const Calculator = () => {
  const [firstValue, setFirstValue] = useState('');
    const [displayValue, setDisplayValue] = useState('0');
      const [operator, setOperator] = useState('');

  const handleNumberInput= (num: string) => {
    if(displayValue == '0') {
      setDisplayValue(num);
    } else {
      setDisplayValue(displayValue + num);
    }
  }

  const handleOperatorInput = (operator: string) => {
    setOperator(operator);
    setFirstValue(displayValue);
    setDisplayValue('0');
  }

  const handleCalculation = () => {
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(displayValue);


    let result: number;

    switch (operator) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '×':
        result = num1 * num2;
        break;
      case '÷':
        result = num1 / num2;
        break;
      case '%':
        result = num1 % num2;
        break;
      default:
        return;
    }

    setDisplayValue(result.toString());
    setFirstValue('');
    setOperator('');
  }

  const handleClear = () => {
    setDisplayValue('0');
    setFirstValue('');
    setOperator('');  
  }
  const handleBackspace = () => {
    setDisplayValue(displayValue.slice(0, -1) || '0');
  }

  return (
    <View style={styles.container}>
      <View style={styles.display}>
       <Text style={{fontSize: 30, fontWeight: 300}}>{firstValue+ operator}</Text>       
       <Text style={{fontSize: 70, fontWeight: 300}}>{displayValue}</Text>
        </View>
      <View style={styles.keypad}>
        <Button title="C" type="top" onPress={handleClear}/>
        <Button title="⌫" type="top"onPress={handleBackspace }/> 
        <Button title="%" type="top"  onPress={()=> handleOperatorInput('%')}/>
        <Button title="÷" type="right"  onPress={()=> handleOperatorInput('÷')}/>
        <Button title="7" type="number" onPress={() => handleNumberInput('7')}/>
        <Button title="8" type="number" onPress={() => handleNumberInput('8')}/>
        <Button title="9" type="number" onPress={() => handleNumberInput('9')}/>
        <Button title="×" type="right"  onPress={()=> handleOperatorInput('×')}/>
        <Button title="6" type="number" onPress={() => handleNumberInput('6')}/>
        <Button title="5" type="number" onPress={() => handleNumberInput('5')}/>
        <Button title="4" type="number" onPress={() => handleNumberInput('4')}/>
        <Button title="-" type="right"  onPress={()=> handleOperatorInput('-')}/>
        <Button title="1" type="number" onPress={() => handleNumberInput('1')}/>
        <Button title="2" type="number" onPress={() => handleNumberInput('2')}/>
        <Button title="3" type="number" onPress={() => handleNumberInput('3')}/>
        <Button title="+" type="right"  onPress={()=> handleOperatorInput('+')}/>
        <Button title="0" type="number" onPress={() => handleNumberInput('0')}/>
        <Button title="00" type="number" onPress={() => handleNumberInput('00')}/>
        <Button title="." type="number" onPress={() => handleNumberInput('.')}/>
        <Button title="=" type="right" onPress={handleCalculation}/>
      </View>  
    </View>
  )
}

export default Calculator

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  display: {
    flex: 1,
    backgroundColor: Colors.gray,
    paddingHorizontal: 20,
    paddingVertical: 40,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    fontSize: 40,
  
  },
  keypad: {
    flex: 2,
    backgroundColor: Colors.light,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    justifyContent: 'center',
    padding: 20,
  },
})