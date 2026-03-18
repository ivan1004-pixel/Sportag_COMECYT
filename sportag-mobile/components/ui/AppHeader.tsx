import React from 'react';
import { View, Text, TouchableOpacity, Alert, Image } from 'react-native';
import { useAuthStore } from '../../store/auth.store';
import { useRouter } from 'expo-router';
import { LogOut, User as UserIcon, Bell } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const AppHeader = () => {
    const router = useRouter();
    const { user, signOut } = useAuthStore();

    // Función para obtener iniciales
    const getInitials = (name: string) => {
        return name?.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase() || 'US';
    };

    const handleLogout = () => {
        Alert.alert("Cerrar Sesión", "¿Seguro que quieres salir?", [
            { text: "Cancelar", style: "cancel" },
            {
                text: "Salir",
                style: "destructive",
                onPress: async () => {
                    await signOut();
                    router.replace('/(auth)/login');
                }
            }
        ]);
    };

    return (
        <View className="bg-slate-900 border-b border-slate-800 pb-4 pt-2 px-6">
        <SafeAreaView edges={['top']}>
        <View className="flex-row justify-between items-center">

        {/* LADO IZQUIERDO: Saludo y Rol */}
        <View className="flex-row items-center">
        {/* Avatar Pequeño */}
        <TouchableOpacity
        onPress={() => router.push('/(tabs)/profile')}
        className="w-10 h-10 bg-blue-600 rounded-full items-center justify-center border-2 border-slate-800 mr-3"
        >
        <Text className="text-white font-bold text-xs">
        {getInitials(user?.full_name || '')}
        </Text>
        </TouchableOpacity>

        <View>
        <Text className="text-gray-400 text-xs">Hola,</Text>
        <Text className="text-white font-bold text-lg leading-5">
        {user?.full_name?.split(' ')[0] || 'Atleta'}
        </Text>
        </View>
        </View>

        {/* LADO DERECHO: Botones de Acción */}
        <View className="flex-row space-x-3 gap-3">
        {/* Botón Perfil (Redundante pero útil) */}
        <TouchableOpacity
        onPress={() => router.push('/(tabs)/profile')}
        className="bg-slate-800 p-2 rounded-full border border-slate-700"
        >
        <UserIcon color="#94a3b8" size={20} />
        </TouchableOpacity>

        {/* Botón Logout */}
        <TouchableOpacity
        onPress={handleLogout}
        className="bg-red-500/10 p-2 rounded-full border border-red-500/20"
        >
        <LogOut color="#ef4444" size={20} />
        </TouchableOpacity>
        </View>

        </View>
        </SafeAreaView>
        </View>
    );
};
