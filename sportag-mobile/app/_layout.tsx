import { Tabs } from 'expo-router';
import { Chrome as Home, User, Settings } from 'lucide-react-native';
import { View } from 'react-native';

// 👇 Importamos nuestro nuevo Header
import { AppHeader } from '../components/ui/AppHeader';

export default function TabsLayout() {
  return (
    <Tabs
    screenOptions={{
      // 👇 AQUÍ OCURRE LA MAGIA:
      header: () => <AppHeader />, // Usamos nuestro componente como Header
          headerShown: true,           // Aseguramos que se muestre

          // Estilos de la barra de abajo (Footer)
          tabBarStyle: {
            backgroundColor: '#0f172a', // slate-900
          borderTopColor: '#1e293b',  // slate-800
          height: 60,
          paddingBottom: 10,
          },
          tabBarActiveTintColor: '#3b82f6',
          tabBarInactiveTintColor: '#64748b',
    }}
    >
    <Tabs.Screen
    name="index"
    options={{
      title: 'Inicio',
      tabBarIcon: ({ color }) => <Home size={24} color={color} />,
    }}
    />

    <Tabs.Screen
    name="profile"
    options={{
      title: 'Perfil',
      // Opcional: Si no quieres el header doble en el perfil, descomenta esto:
      // headerShown: false,
      tabBarIcon: ({ color }) => <User size={24} color={color} />,
    }}
    />
    </Tabs>
  );
}
