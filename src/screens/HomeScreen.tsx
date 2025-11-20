import React, { useState, useEffect } from "react";
import { View, Text, Image, Button, StyleSheet, Modal, TouchableOpacity } from "react-native";
import Constants from "expo-constants";
import { StatusBar } from "expo-status-bar";

export default function HomeScreen() {
    const [cat, setCat] = useState<any>(null);
    const [modalVisible, setModalVisible] = useState(false);

    async function fetchCat() {
        try {
            const res = await fetch("https://api.ai-cats.net/v1/cat");
            const json = await res.json();
            setCat(json);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        fetchCat();
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🐱 Cat API Viewer</Text>

            {cat ? (
                <Image
                    source={{ uri: cat?.url }}
                    style={{ width: 250, height: 250, borderRadius: 12, marginBottom: 16 }}
                />
            ) : (
                <Text>Carregando...</Text>
            )}

            <Button title="Novo gato!" onPress={fetchCat} />
            <Button title="Abrir Modal" onPress={() => setModalVisible(true)} />

            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>Sobre este app</Text>
                        <Text>App que consome uma API de gatos usando React Native + Expo</Text>
                        <TouchableOpacity
                            onPress={() => setModalVisible(false)}
                            style={styles.closeBtn}
                        >
                            <Text style={{ color: "white" }}>Fechar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: Constants.statusBarHeight + 10,
        backgroundColor: "#f9f9f9",
    },
    title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        backgroundColor: "#fff",
        width: "85%",
        borderRadius: 10,
        padding: 20,
        alignItems: "center",
    },
    modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
    closeBtn: {
        marginTop: 12,
        backgroundColor: "#333",
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 6,
    },
});
