import React from 'react';
import { Modal, View, Text, Image, StyleSheet, Pressable } from 'react-native';

interface CatModalProps {
    visible: boolean;
    onClose: () => void;
    onFavorite: (img: string) => void;
    catImage?: string;
}

export default function CatModal({ visible, onClose, onFavorite, catImage }: CatModalProps) {
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <Text style={styles.title}>Gato aleatório</Text>

                    {catImage ? (
                        <Image source={{ uri: catImage }} style={styles.image} />
                    ) : (
                        <Text>Nenhuma imagem carregada.</Text>
                    )}

                    <View style={styles.buttonRow}>
                        {catImage && (
                            <Pressable
                                style={[styles.button, styles.favoriteButton]}
                                onPress={() => onFavorite(catImage)}
                            >
                                <Text style={styles.buttonText}>Favoritar</Text>
                            </Pressable>
                        )}

                        <Pressable style={styles.button} onPress={onClose}>
                            <Text style={styles.buttonText}>Fechar</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    modalView: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 25,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: '80%',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    image: {
        width: 250,
        height: 250,
        borderRadius: 10,
        marginBottom: 20,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 10,
    },
    button: {
        backgroundColor: '#2196F3',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 15,
    },
    favoriteButton: {
        backgroundColor: '#E91E63',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
