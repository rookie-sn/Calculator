import { Text, View, StyleSheet} from "react-native";
import {Stack} from "expo-router";
import Calculator from "../components/calculator";

export default function Index() {
  return (
    <>
    <Stack.Screen options={{title:'Calculator'}} />
    <Calculator />
    </>
    );
  }

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

});
