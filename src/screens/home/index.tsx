import { View, Text, Pressable } from "react-native";
import {styles} from '../../styles/homeStyle'
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/COLORS";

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
                        <View style={styles.boxDetails1}>
                            <View style={styles.boxDetailsNextTravel}>
                                <Text style={styles.boxDetailsNextTravelText}>Próxima viagem</Text>
                            </View>
                            <Ionicons name="airplane-outline" size={25} color={COLORS.white}/>
                        </View>

                        <View style={styles.boxDetails2}>
                            <Text style={styles.boxDetails2Text}>Prado</Text>
                            <Text style={styles.boxDetails2Text}>Bahia</Text>
                        </View>

                        <View style={styles.boxDetails3}>
                            <View style={styles.boxDetails3Time}>
                                <View style={styles.boxDetails3TimeDays}>
                                    <Text style={styles.boxDetails3TimeDaysText}>14</Text>
                                    <Text style={styles.boxDetails3TimeDaysTextSub}>dias</Text>
                                </View>

                                <View style={styles.boxDetails3TimeSeparator}/>

                                <View style={styles.boxDetails3TimeDays}>  
                                    <Text style={styles.boxDetails3TimeDaysText}>08</Text>
                                    <Text style={styles.boxDetails3TimeDaysTextSub}>Horas</Text>
                                </View>
                            </View>

                            <View style={styles.detalhesButton}>
                                <Text style={styles.detalhesButtonText}>Detalhes</Text>
                                <Ionicons name="caret-forward-outline" size={19} color={COLORS.primary}/>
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