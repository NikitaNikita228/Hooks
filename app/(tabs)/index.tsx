import useTheme from "@/hooks/useTheme";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useEffect, useState } from "react";

interface Post{
    id:number;
    title:string;
    body:string;
}

export default function Index(){

    const {colors}=useTheme();
    const styles=createStyles(colors);
    const [posts,setPosts]=useState<Post[]>([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    useEffect(()=>{
        async function loadNews(){
            try{
                const response=await fetch(
                    "https://jsonplaceholder.typicode.com/posts?_limit=10"
                );
                if(!response.ok){
                    throw new Error("Failed loading news");
                }
                const data=await response.json();
                setPosts(data);

            }catch(e:any){
                setError(e.message);
            }finally{
                setLoading(false);
            }

        }
        loadNews();
    },[]);

    if(loading){
        return(
            <View style={styles.center}>
                <ActivityIndicator
                    size="large"
                    color={colors.primary}
                />
            </View>
        );
    }

    if(error){
        return(
            <View style={styles.center}>
                <Text style={styles.error}>{error}</Text>
            </View>
        );
    }
    return(
        <View style={styles.container}>
            <FlatList
                data={posts}
                keyExtractor={(item)=>item.id.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={({item})=>(
                    <View style={styles.card}>
                        <Text style={styles.title}>
                            {item.title}
                        </Text>
                        <Text style={styles.body}>
                            {item.body}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}

const createStyles=(colors:any)=>StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:colors.bg,
        padding:16,
    },
    center:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:colors.bg,
    },
    card:{
        backgroundColor:colors.surface,
        borderRadius:16,
        padding:16,
        marginBottom:16,
        borderWidth:1,
        borderColor:colors.border,

        shadowColor:colors.shadow,
        shadowOpacity:0.15,
        shadowRadius:8,
        shadowOffset:{
            width:0,
            height:2,
        },
        elevation:3,
    },
    title:{
        fontSize:20,
        fontWeight:"700",
        color:colors.text,
        marginBottom:10,
    },
    body:{
        fontSize:16,
        color:colors.textMuted,
        lineHeight:24,
    },
    error:{
        color:colors.danger,
        fontSize:18,
    }
});