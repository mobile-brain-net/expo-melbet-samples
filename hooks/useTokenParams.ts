import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

const LOCAL_STORAGE_TOKEN_KEY = "userAuthToken";
const LOCAL_STORAGE_DATE_KEY = "firstDownloadDate";

function uuidv4(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function todayDDMMYYYY(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export const useTokenParams = (): {
  token: string | null;
  firstDownloadDate: string | null;
  isFirstDownload: boolean;
  isLoading: boolean;
} => {
  const [token, setToken] = useState<string | null>(null);
  const [firstDownloadDate, setFirstDownloadDate] = useState<string | null>(
    null
  );
  const [isFirstDownload, setIsFirstDownload] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const getToken = async () => {
      try {
        const storageToken = await AsyncStorage.getItem(
          LOCAL_STORAGE_TOKEN_KEY
        );
        const storageDate = await AsyncStorage.getItem(LOCAL_STORAGE_DATE_KEY);

        if (storageDate) {
          setFirstDownloadDate(storageDate);
        } else {
          const downloadDate = todayDDMMYYYY();
          await AsyncStorage.setItem(LOCAL_STORAGE_DATE_KEY, downloadDate);
          setFirstDownloadDate(downloadDate);
        }

        if (storageToken) {
          setToken(storageToken);
          setIsFirstDownload(false);
        } else {
          setIsFirstDownload(true);
          const newToken = uuidv4();
          await AsyncStorage.setItem(LOCAL_STORAGE_TOKEN_KEY, newToken);
          setToken(newToken);
        }
      } catch (error) {
        console.error("Error accessing AsyncStorage:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getToken();
  }, []);

  return { token, firstDownloadDate, isFirstDownload, isLoading };
};
