import React from "react";
import { View, Text, Image, StyleSheet, FlatList, Pressable } from "react-native";
import { useFavorites } from "../context/FavoritesContext";

export default function Tab2Screen() {
    const { favorites, removeFavorite } = useFavorites();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Favoritos</Text>

            {favorites.length === 0 && (
                <Text style={styles.empty}>Nenhum favorito ainda.</Text>
            )}

            <FlatList
                data={favorites}
                keyExtractor={(item) => item.id}
                contentContainerStyle={favorites.length === 0 ? { flex: 1 } : { paddingBottom: 40 }}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Image source={{ uri: item.url }} style={styles.img} />

                        <Pressable
                            style={styles.removeBtn}
                            onPress={() => removeFavorite(item.id)}
                        >
                            <Text style={styles.removeText}>Remover</Text>
                        </Pressable>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1,
        padding: 20,
        alignItems: "center",
    },

    title: { 
        fontSize: 22, 
        fontWeight: "bold", 
        marginBottom: 20 
    },

    empty: { 
        marginTop: 40, 
        fontSize: 16, 
        color: "#555" 
    },

    item: {
        marginBottom: 25,
        alignItems: "center",
    },

    img: {
        width: 250,
        height: 250,
        borderRadius: 15,
        marginBottom: 10,
        backgroundColor: "#ddd",
    },

    removeBtn: {
        backgroundColor: "#e53935",
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 8,
    },

    removeText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
