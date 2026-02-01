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

export default function CylinderVolume() {
  const router = useRouter();

  // ตัวแปรที่รับค่าจากผู้ใช้
  const [radius, setRadius] = useState(""); 
  const [height, setHeight] = useState("");
  const [volume, setVolume] = useState(""); 

  function calVolume() {
    const r = parseFloat(radius) || 0;
    const h = parseFloat(height) || 0;

    // สูตร π × r² × h
    const result = Math.PI * r * r * h;

    // ปัดทศนิยม 2 ตำแหน่ง
    setVolume(result.toFixed(2));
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
        <Text style={styles.mainTitle}>ปริมาตรทรงกระบอก</Text>

        {/* แสดงผลลัพธ์ */}
        <Text style={styles.textResult}>
          รัศมี {radius || 0} หน่วย{"\n"}
          ความสูง {height || 0} หน่วย{"\n"}
          ปริมาตร = {volume} ลูกบาศก์หน่วย
        </Text>

        {/* กรอกรัศมี */}
        <TextInput
          value={radius}
          onChangeText={setRadius}
          keyboardType="numeric"
          style={styles.textInput}
          placeholder="กรอกรัศมี"
        />

        {/* กรอกความสูง */}
        <TextInput
          value={height}
          onChangeText={setHeight}
          keyboardType="numeric"
          style={styles.textInput}
          placeholder="กรอกความสูง"
        />

        <TouchableOpacity style={styles.button} onPress={calVolume}>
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
