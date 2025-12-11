import { Button, Text, View, StyleSheet, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
export default function Square() {
  const router = useRouter();

  // พท.สี่เหลี่ยม = กว้าง * ยาว

  const [width, setWidth] = useState(0);
  const [lenght, setLenght] = useState(0);
  const [area, setArea] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
      <Button
        title="กลับหน้าแรก"
        onPress={() => router.navigate("..")}
      ></Button>

      <TextInput value={width.toString()} onChangeText={(w) => setWidth(Number(w))} style={styles.textInput} placeholder="ความกว้าง" />
      <TextInput value={lenght.toString()} onChangeText={(l) => setLenght(Number(l))} style={styles.textInput} placeholder="ความยาว" />
      <Button title="คำนวณ" onPress={() => setArea(width * lenght)}/>
      <Text style={styles.mainTitle}>พื้นที่สี่เหลี่ยม = {area}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#cafcd7",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  mainTitle: {
    fontSize: 30,
    fontWeight: "700",
  },
  textInput: {
    backgroundColor: "#efdaf2",
    padding: 15,
    borderWidth: 1,
    width: "80%",
    borderRadius: 10,
  },
});
