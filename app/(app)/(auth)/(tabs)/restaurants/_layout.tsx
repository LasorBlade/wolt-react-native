import { Stack } from 'expo-router';
import React from 'react';

const Layout = () => {
  return (
    <Stack screenOptions={{ contentStyle:{backgroundColor:'#FFF'}}}>
        <Stack.Screen name='index' options={{ headerShown:false }} />
    </Stack>
  );
};

export default Layout