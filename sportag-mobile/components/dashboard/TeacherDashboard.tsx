import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Users, Calendar, PlusCircle, TrendingUp, ClipboardList } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export const TeacherDashboard = () => {
    const router = useRouter();

    // --- LÓGICA DE BOTONES ---
    const handleNewClass = () => {
        // Aquí iríamos a la pantalla de crear clase
        // router.push('/(teacher)/create-class');
        Alert.alert("Nueva Clase", "Aquí se abrirá el formulario para agendar una clase.");
    };

    const handleManageRoutines = () => {
        Alert.alert("Rutinas", "Aquí gestionarás las rutinas de tus alumnos.");
    };

    const handlePerformance = () => {
        Alert.alert("Rendimiento", "Gráficas de progreso de tus atletas.");
    };

    return (
        <View className="flex-1">
        {/* Título de Sección */}
        <Text className="text-white text-lg font-bold mb-4">Resumen General</Text>

        {/* Tarjetas de Estadísticas */}
        <View className="flex-row justify-between mb-8">
        <TouchableOpacity
        className="bg-slate-800 p-4 rounded-xl flex-1 mr-2 border border-slate-700 active:bg-slate-700"
        onPress={() => Alert.alert('Alumnos', 'Lista detallada de alumnos')}
        >
        <View className="flex-row items-center mb-2">
        <Users color="#60a5fa" size={20} />
        <Text className="text-gray-400 ml-2 text-xs font-bold uppercase">Alumnos</Text>
        </View>
        <Text className="text-white text-3xl font-bold">24</Text>
        <Text className="text-green-500 text-xs mt-1">+2 esta semana</Text>
        </TouchableOpacity>

        <TouchableOpacity
        className="bg-slate-800 p-4 rounded-xl flex-1 ml-2 border border-slate-700 active:bg-slate-700"
        onPress={() => Alert.alert('Agenda', 'Calendario de clases')}
        >
        <View className="flex-row items-center mb-2">
        <Calendar color="#f472b6" size={20} />
        <Text className="text-gray-400 ml-2 text-xs font-bold uppercase">Clases Hoy</Text>
        </View>
        <Text className="text-white text-3xl font-bold">4</Text>
        <Text className="text-gray-500 text-xs mt-1">Siguiente: 16:00</Text>
        </TouchableOpacity>
        </View>

        {/* Acciones Rápidas */}
        <Text className="text-white text-lg font-bold mb-4">Panel de Control</Text>

        <View className="space-y-4">
        {/* Botón Nueva Clase */}
        <TouchableOpacity
        onPress={handleNewClass}
        className="bg-blue-600 p-4 rounded-xl flex-row items-center shadow-lg shadow-blue-500/20 active:bg-blue-700"
        >
        <View className="bg-blue-500/30 p-2 rounded-full mr-4">
        <PlusCircle color="white" size={24} />
        </View>
        <View className="flex-1">
        <Text className="text-white font-bold text-lg">Programar Clase</Text>
        <Text className="text-blue-200 text-xs">Crear nueva sesión de entrenamiento</Text>
        </View>
        </TouchableOpacity>

        {/* Botón Rutinas */}
        <TouchableOpacity
        onPress={handleManageRoutines}
        className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex-row items-center active:bg-slate-700"
        >
        <View className="bg-slate-700 p-2 rounded-full mr-4">
        <ClipboardList color="#94a3b8" size={24} />
        </View>
        <View className="flex-1">
        <Text className="text-white font-bold text-lg">Biblioteca de Rutinas</Text>
        <Text className="text-gray-400 text-xs">Asignar ejercicios a alumnos</Text>
        </View>
        </TouchableOpacity>

        {/* Botón Métricas */}
        <TouchableOpacity
        onPress={handlePerformance}
        className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex-row items-center active:bg-slate-700"
        >
        <View className="bg-slate-700 p-2 rounded-full mr-4">
        <TrendingUp color="#94a3b8" size={24} />
        </View>
        <View className="flex-1">
        <Text className="text-white font-bold text-lg">Métricas & Análisis</Text>
        <Text className="text-gray-400 text-xs">Ver rendimiento de atletas</Text>
        </View>
        </TouchableOpacity>
        </View>
        </View>
    );
};
