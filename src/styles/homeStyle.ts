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
        marginBottom: 20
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
        backgroundColor: COLORS.primary,
        borderRadius: 15,
        padding: 15,
        marginTop: 10
    },
    boxDetails1:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        marginTop: 10
    },
    boxDetailsNextTravel:{
        backgroundColor: COLORS.third,
        padding: 3,
        borderRadius: 10,
        paddingHorizontal: 7,
    },
    boxDetailsNextTravelText:{
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '600'
    },
    boxDetails2:{
        marginBottom: 20
    },
    boxDetails2Text:{
        fontSize: 25,
        fontWeight: '600',
        color: COLORS.white
    },
    boxDetails3:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.third,
        padding: 10,
        borderRadius: 15,
        marginBottom: 15
    },
    boxDetails3Time:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 5
    },
    boxDetails3TimeDays:{
        padding: 5,
        alignItems: 'center'
    },
    boxDetails3TimeSeparator:{
        width: 1,
        height: 25,
        backgroundColor: COLORS.white,
        marginHorizontal: 10
    },
    boxDetails3TimeDaysText:{
        fontSize: 30,
        fontWeight: '600',
        color: COLORS.white
    },
    boxDetails3TimeDaysTextSub:{
        fontSize: 12,
        fontWeight: '400',
        color: COLORS.white
    },
    detalhesButton:{
        backgroundColor: COLORS.white,
        padding: 10,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    detalhesButtonText:{
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.primary
    },
    box2:{
        flex:2,
    },
})