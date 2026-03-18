import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useAuthStore } from '../../store/auth.store';
import { useRouter } from 'expo-router';
import { LogOut, User, Shield, ChevronRight, Settings, CreditCard, Bell } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
    const router = useRouter();
    const { user, signOut } = useAuthStore();

    const handleLogout = () => {
        Alert.alert(
            "Cerrar Sesión",
            "¿Estás seguro que quieres salir?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Salir",
                    style: "destructive",
                    onPress: async () => {
                        await signOut();
                        // Forzamos la salida al login
                        router.replace('/(auth)/login');
                    }
                }
            ]
        );
    };

    // Obtener iniciales para el avatar
    const getInitials = (name: string) => {
        return name
        ?.split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase() || 'US';
    };

    return (
        <View className="flex-1 bg-slate-900">
        <SafeAreaView className="flex-1">
        <ScrollView contentContainerStyle={{ padding: 24 }}>

        <Text className="text-white text-3xl font-bold mb-8">Mi Perfil</Text>

        {/* TARJETA DE USUARIO */}
        <View className="bg-slate-800 p-6 rounded-2xl border border-slate-700 mb-8 flex-row items-center">
        {/* Avatar con Iniciales */}
        <View className="w-20 h-20 bg-blue-600 rounded-full items-center justify-center border-4 border-slate-900 mr-4">
        <Text className="text-white text-2xl font-bold">
        {getInitials(user?.full_name || '')}
        </Text>
        </View>

        <View className="flex-1">
        <Text className="text-white text-xl font-bold mb-1">
        {user?.full_name || 'Usuario'}
        </Text>
        <Text className="text-gray-400 text-sm mb-2">
        {user?.email || 'correo@ejemplo.com'}
        </Text>
        <View className="bg-slate-700 self-start px-3 py-1 rounded-full">
        <Text className="text-blue-400 text-xs font-bold uppercase tracking-wider">
        {user?.role || 'INVITADO'}
        </Text>
        </View>
        </View>
        </View>

        {/* SECCIONES DE MENÚ */}
        <Text className="text-gray-500 font-bold mb-4 uppercase text-xs tracking-widest">Cuenta</Text>

        <View className="bg-slate-800 rounded-2xl overflow-hidden mb-8 border border-slate-700">
        <MenuItem icon={User} label="Editar Datos Personales" />
        <MenuItem icon={Shield} label="Seguridad y Contraseña" />
        <MenuItem icon={Bell} label="Notificaciones" isLast />
        </View>

        <Text className="text-gray-500 font-bold mb-4 uppercase text-xs tracking-widest">General</Text>

        <View className="bg-slate-800 rounded-2xl overflow-hidden mb-8 border border-slate-700">
        <MenuItem icon={CreditCard} label="Suscripción / Pagos" />
        <MenuItem icon={Settings} label="Configuración de la App" isLast />
        </View>

        {/* BOTÓN CERRAR SESIÓN */}
        <TouchableOpacity
        onPress={handleLogout}
        className="flex-row items-center justify-center bg-red-500/10 p-4 rounded-xl border border-red-500/20 active:bg-red-500/20 mb-10"
        >
        <LogOut color="#ef4444" size={20} className="mr-2" />
        <Text className="text-red-500 font-bold text-lg">Cerrar Sesión</Text>
        </TouchableOpacity>

        <Text className="text-center text-gray-600 text-xs mb-8">
        Sportag App v2.0.1 (Build 104)
        </Text>

        </ScrollView>
        </SafeAreaView>
        </View>
    );
}

// Componente auxiliar para los items del menú
const MenuItem = ({ icon: Icon, label, isLast = false }: { icon: any, label: string, isLast?: boolean }) => (
    <TouchableOpacity
    className={`flex-row items-center p-4 ${!isLast ? 'border-b border-slate-700' : ''} active:bg-slate-700`}
    >
    <View className="bg-slate-700/50 p-2 rounded-lg mr-4">
    <Icon size={20} color="#94a3b8" />
    </View>
    <Text className="text-white flex-1 font-medium">{label}</Text>
    <ChevronRight size={20} color="#475569" />
    </TouchableOpacity>
);
