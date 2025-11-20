import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Tipo de item salvo
export type FavoriteItem = {
    id: string;
    url: string;
};

type FavoritesContextType = {
    favorites: FavoriteItem[];
    addFavorite: (url: string) => void;
    removeFavorite: (id: string) => void;
};

// Contexto inicial com funções vazias
const FavoritesContext = createContext<FavoritesContextType>({
    favorites: [],
    addFavorite: () => {},
    removeFavorite: () => {},
});

type ProviderProps = {
    children: ReactNode;
};

export const FavoritesProvider = ({ children }: ProviderProps) => {
    const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

    // Carregar favoritos ao abrir o app
    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        try {
            const json = await AsyncStorage.getItem("favorites");

            if (json !== null) {
                const parsed = JSON.parse(json);
                if (Array.isArray(parsed)) {
                    setFavorites(parsed);
                }
            }

        } catch (error) {
            console.log("Erro ao carregar favoritos:", error);
        }
    };

    const saveFavorites = async (newList: FavoriteItem[]) => {
        try {
            setFavorites(newList);
            await AsyncStorage.setItem("favorites", JSON.stringify(newList));
        } catch (error) {
            console.log("Erro ao salvar favoritos:", error);
        }
    };

    const addFavorite = (url: string) => {
        // impedir duplicados pela URL
        const exists = favorites.some((item) => item.url === url);
        if (exists) return;

        const newItem: FavoriteItem = {
            id: Date.now().toString(),
            url,
        };

        const updated = [...favorites, newItem];
        saveFavorites(updated);
    };

    const removeFavorite = (id: string) => {
        const updated = favorites.filter((item) => item.id !== id);
        saveFavorites(updated);
    };

    return (
        <FavoritesContext.Provider
            value={{ favorites, addFavorite, removeFavorite }}
        >
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => useContext(FavoritesContext);
