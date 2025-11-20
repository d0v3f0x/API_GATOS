import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveItem(key: string, value: any) {
  try {
    if (Platform.OS === "web") {
      localStorage.setItem(key, JSON.stringify(value));
    } else {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    }
  } catch (err) {
    console.log("Erro ao salvar:", err);
  }
}

export async function loadItem(key: string) {
  try {
    if (Platform.OS === "web") {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } else {
      const item = await AsyncStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    }
  } catch (err) {
    console.log("Erro ao carregar:", err);
    return null;
  }
}
