import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '@/utils/colors'

const Button = ({title, type, onPress}: {title: string, type: 'top' | 'number' | 'right'; onPress: () => void}) => {
  return (
    <TouchableOpacity style={[styles.button, 
      {backgroundColor: type == "top" ? Colors.btnDark : type == "right" ? Colors.btnRight : Colors.btnLight},
    ]} onPress={onPress}>
         <Text style={{fontSize: 34, color: type == "number" ? Colors.black : Colors.white}}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
    button: {  
        height: 75,
        width: 70,
        borderRadius: 10, 
        marginLeft: 10,
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.btnDark,
        color: Colors.gray,
    },
})