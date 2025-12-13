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

export default function Square() {
  const router = useRouter();

  // พท.สี่เหลี่ยม = กว้าง * ยาว

    const [price, setPrice] = useState(0);
    const [rate, setRate] = useState(0);
    const [time, setTime] = useState(0);
    const [interest, setInterest] = useState(0);
    const [total, setTotal] = useState(0);

    function calIntersest() {
        const i = price * rate * time;
        setInterest(i);
        setTotal(price+i)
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
        <Text style={styles.mainTitle}>คำนวณดอกเบี้ย</Text>

        <Text style={styles.textResult}>
          เงินต้น {price} บาท{"\n"}
          ดอกเบี้ย {interest} บาท{"\n"}
          ยอดรวม {total} บาท
        </Text>
        
        <Text style={{marginRight: 250}}>กรอกเงินต้น</Text>
        <TextInput
          value={price.toString()}
          onChangeText={(p) => setPrice(Number(p))}
          style={styles.textInput}
          placeholder="เงินต้น (บาท)"
        />
        <Text style={{marginRight: 240}}>อัตราดอกเบี้ย</Text>
        <TextInput
          value={rate.toString()}
          onChangeText={(r) => setRate(parseFloat(r) || 0)}
          style={styles.textInput}
          placeholder="อัตราดอกเบี้ย"
        />
        <Text style={{marginRight: 265}}>ระยะเวลา</Text>
        <TextInput
          value={time.toString()}
          onChangeText={(t) => setTime(Number(t))}
          style={styles.textInput}
          placeholder="ระยะเวลา (ปี)"
        />
        <TouchableOpacity style={styles.button} onPress={() => calIntersest()}>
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
    fontSize: 30,
    fontWeight: "700",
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
  },
  button: {
    padding: 15,
    backgroundColor: "#fcd9d7",
    borderRadius: 15,
    margin: 10,
    
  },
  button2: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#fcd9d7",
    borderRadius: 15,
    margin: 10,
    alignItems: "center",
    gap: 10,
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
    width: "100%"
  },
});
