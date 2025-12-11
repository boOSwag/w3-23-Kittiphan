import { Button, Text, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    const router = useRouter()

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>หน้าแรก</Text>
            <Button title="ไปหน้า 2" onPress={() => router.navigate('/square')}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#cafcd7",
        justifyContent:"center",
        alignItems:"center"
    },
    mainTitle:{
        fontSize:30,
        fontWeight:"700",
        
    }
})