import { StyleSheet } from "react-native";
import { COLORS } from "../constants/COLORS";



export const styles = StyleSheet.create({
    container:{
        flex:1,
    },
    box1:{
        flex: 1.5,
        backgroundColor: COLORS.white,
        borderBottomEndRadius: 50,
        borderBottomStartRadius: 50,
        elevation:1,
        padding: 10
    },
    boxName:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor:'orange'
    },
    boxNameExplore:{
        color: COLORS.subtext
    },
    boxNameTitle:{
        fontSize: 18,
        fontWeight: '600'
    },
    boxIcon:{
        height: 50,
        width: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        elevation: 5
    },
    iconAdd:{
        fontWeight: 'bold',
        color:COLORS.white
    },
    containerDetails:{
        
    },
    box2:{
        flex:2
    },
})