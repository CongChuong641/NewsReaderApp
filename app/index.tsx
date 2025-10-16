// file: app/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from "@react-native-community/netinfo";
import { Link } from 'expo-router'; // <-- Import Link từ expo-router
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const API_URL = 'https://api.spaceflightnewsapi.net/v3/articles?_limit=20';
const CACHE_KEY = 'news_cache';

// Định nghĩa kiểu dữ liệu cho một bài báo
type Article = {
  id: number;
  title: string;
  summary: string;
  newsSite: string;
  publishedAt: string;
  url: string;
};

export default function NewsListScreen() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const fetchNews = async () => {
      const netInfoState = await NetInfo.fetch();
      setIsOffline(!netInfoState.isConnected);

      if (netInfoState.isConnected) {
        try {
          const response = await fetch(API_URL);
          const data = await response.json();
          setArticles(data);
          await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data));
        } catch (error) {
          console.error("Lỗi khi fetch API:", error);
          loadFromCache();
        }
      } else {
        loadFromCache();
      }
      setLoading(false);
    };

    fetchNews();
  }, []);

  const loadFromCache = async () => {
    try {
      const cachedData = await AsyncStorage.getItem(CACHE_KEY);
      if (cachedData !== null) {
        setArticles(JSON.parse(cachedData));
      }
    } catch (error) {
      console.error("Lỗi khi đọc cache:", error);
    }
  };

  if (loading) {
    return <ActivityIndicator style={styles.centered} size="large" />;
  }

  const renderItem = ({ item }: { item: Article }) => (
    // Sử dụng Link để điều hướng và truyền dữ liệu
    <Link href={{ pathname: "/detail", params: { article: JSON.stringify(item) } }} asChild>
      <TouchableOpacity style={styles.itemContainer}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemSource}>{item.newsSite}</Text>
      </TouchableOpacity>
    </Link>
  );

  return (
    <SafeAreaView style={styles.container}>
      {isOffline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>Chế độ Offline</Text>
        </View>
      )}
      <FlatList
        data={articles}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 10 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  offlineBanner: { padding: 10, backgroundColor: '#ffc107', alignItems: 'center' },
  offlineText: { color: '#000', fontWeight: 'bold' },
  itemContainer: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  itemTitle: { fontSize: 16, fontWeight: 'bold' },
  itemSource: { fontSize: 12, color: 'gray', marginTop: 5 },
});