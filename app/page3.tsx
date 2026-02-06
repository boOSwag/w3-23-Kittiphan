import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";

export default function KgToPound() {
  const router = useRouter();

  // รับค่ากิโลกรัม
  const [kg, setKg] = useState("");
  const [lb, setLb] = useState("");

  function calPound() {
    const kgValue = parseFloat(kg) || 0;

    // สูตร กิโลกรัม → ปอนด์
    const result = kgValue / 0.4536;

    // ปัดทศนิยม 2 ตำแหน่ง
    setLb(result.toFixed(2));
  }

  return (
    <View style={styles.body}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <TouchableOpacity
          style={styles.button2}
          onPress={() => router.navigate("..")}
        >
          <FontAwesome6 name="chevron-left" size={20} />
          <Text style={styles.textButton}>กลับหน้าแรก</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <Text style={styles.mainTitle}>แปลงกิโลกรัมเป็นปอนด์</Text>

        {/* แสดงผลลัพธ์ */}
        <Text style={styles.textResult}>
          {kg || 0} กิโลกรัม {"\n"}
          = {lb || 0} ปอนด์
        </Text>

        {/* กรอกกิโลกรัม */}
        <TextInput
          value={kg}
          onChangeText={setKg}
          keyboardType="numeric"
          style={styles.textInput}
          placeholder="กรอกน้ำหนัก (กิโลกรัม)"
        />

        <TouchableOpacity style={styles.button} onPress={calPound}>
          <Text style={styles.textButton}>คำนวณ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    width: "100%",
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  textInput: {
    backgroundColor: "#cafcd7",
    padding: 15,
    borderWidth: 1,
    width: "80%",
    borderRadius: 10,
  },
  textResult: {
    fontSize: 23,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 35,
  },
  button: {
    padding: 15,
    backgroundColor: "#fcd9d7",
    borderRadius: 15,
    margin: 10,
    width: "40%",
    alignItems: "center",
  },
  button2: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#fcd9d7",
    borderRadius: 15,
    margin: 10,
    alignItems: "center",
    gap: 10,
    width: "40%",
    justifyContent: "center",
  },
  textButton: {
    fontSize: 20,
    fontWeight: "700",
  },
  body: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
    gap: 20,
    width: "100%",
  },
});
