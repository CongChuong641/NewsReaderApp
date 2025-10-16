// file: app/_layout.tsx
import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Tin Tức Offline' }} />
      <Stack.Screen name="detail" options={{ title: 'Chi Tiết Bài Viết' }} />
    </Stack>
  );
}