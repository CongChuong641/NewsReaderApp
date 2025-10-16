// file: app/detail.tsx
import { useLocalSearchParams } from 'expo-router'; // <-- Hook để nhận dữ liệu
import React from 'react';
import { Button, Linking, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function NewsDetailScreen() {
  // Nhận dữ liệu được truyền qua
  const params = useLocalSearchParams();
  const article = JSON.parse(params.article as string);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.source}>Nguồn: {article.newsSite}</Text>
        <Text style={styles.publishedAt}>
          Xuất bản: {new Date(article.publishedAt).toLocaleString()}
        </Text>
        <Text style={styles.summary}>{article.summary}</Text>
        <View style={styles.buttonContainer}>
          <Button 
            title="Đọc bài viết gốc" 
            onPress={() => Linking.openURL(article.url)} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  contentContainer: { padding: 15 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  source: { fontSize: 14, color: 'gray', marginBottom: 5 },
  publishedAt: { fontSize: 14, color: 'gray', marginBottom: 20, fontStyle: 'italic' },
  summary: { fontSize: 16, lineHeight: 24 },
  buttonContainer: { marginTop: 20 },
});