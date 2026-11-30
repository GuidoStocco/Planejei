import { View, Text, Pressable } from "react-native";
import {styles} from '../../styles/homeStyle'
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen(){
    return(
        <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
            <View style={styles.container}>
                <View style={styles.box1}>
                    <View style={styles.boxName}>
                        <View>
                            <Text style={styles.boxNameExplore}>Pronto para explorar?</Text>
                            <Text style={styles.boxNameTitle}>Olá, Guido!👋</Text>
                        </View>

                        <Pressable style={styles.boxIcon} onPress={() => {}}>
                            <Ionicons name="add-outline" size={28} style={styles.iconAdd}/>
                        </Pressable>
                    </View>

                    <View style={styles.containerDetails}>
                        <View>
                            <View>
                                <Text>Próxima viagem</Text>
                            </View>
                            <Text>OLa</Text>
                        </View>

                        <View>
                            <Text>Prado</Text>
                            <Text>Bahia</Text>
                        </View>

                        <View>
                            <View>
                                <View>
                                    <Text>14</Text>
                                    <Text>dias</Text>
                                </View>

                                <View/>

                                <View>  
                                    <Text>08</Text>
                                    <Text>Horas</Text>
                                </View>
                            </View>

                            <View>
                                <Text>Detalhes</Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={styles.box2}>

                </View>
            </View>
        </SafeAreaView>
    )
}