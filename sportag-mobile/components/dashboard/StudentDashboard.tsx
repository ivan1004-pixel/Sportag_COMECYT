import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Play, CalendarClock, Trophy, Dumbbell, CheckCircle2 } from 'lucide-react-native';

export const StudentDashboard = () => {

    // --- LÓGICA DE ALUMNO ---
    const handleStartWorkout = () => {
        Alert.alert("¡A entrenar!", "Iniciando cronómetro y seguimiento de rutina...");
    };

    const handleViewDetails = () => {
        Alert.alert("Detalles", "Aquí verías los pesos y repeticiones exactas.");
    };

    return (
        <View className="flex-1">
        {/* Título */}
        <Text className="text-white text-lg font-bold mb-4">Tu Actividad</Text>

        {/* Tarjeta HERO: Próxima Clase */}
        <TouchableOpacity
        onPress={handleViewDetails}
        activeOpacity={0.9}
        className="bg-blue-600 rounded-2xl p-5 mb-6 shadow-lg shadow-blue-900/50"
        >
        <View className="flex-row justify-between items-start">
        <View>
        <Text className="text-blue-100 font-medium mb-1 uppercase text-xs tracking-wider">Próxima Sesión</Text>
        <Text className="text-white text-2xl font-bold mb-2">CrossFit Avanzado</Text>

        <View className="flex-row items-center bg-blue-800/50 self-start px-3 py-1.5 rounded-lg">
        <CalendarClock color="#bfdbfe" size={14} />
        <Text className="text-white text-xs ml-2 font-bold">Hoy, 18:30 PM</Text>
        </View>
        </View>

        <View className="bg-white/20 p-3 rounded-xl">
        <Dumbbell color="white" size={28} />
        </View>
        </View>

        {/* Separador sutil */}
        <View className="h-[1px] bg-blue-400/30 my-4" />

        <View className="flex-row items-center">
        <Text className="text-blue-100 text-xs flex-1">Coach: Roberto Gómez</Text>
        <Text className="text-white font-bold text-xs">Ver Detalles →</Text>
        </View>
        </TouchableOpacity>

        {/* Estadísticas Personales */}
        <View className="flex-row justify-between mb-8">
        <View className="bg-slate-800 p-4 rounded-xl flex-1 mr-2 border border-slate-700 items-center">
        <Trophy color="#fbbf24" size={24} className="mb-2" />
        <Text className="text-white text-xl font-bold">12</Text>
        <Text className="text-gray-500 text-xs text-center">Clases Completadas</Text>
        </View>

        <View className="bg-slate-800 p-4 rounded-xl flex-1 ml-2 border border-slate-700 items-center">
        <CheckCircle2 color="#4ade80" size={24} className="mb-2" />
        <Text className="text-white text-xl font-bold">85%</Text>
        <Text className="text-gray-500 text-xs text-center">Asistencia Mensual</Text>
        </View>
        </View>

        {/* Lista de Rutina Actual */}
        <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-lg font-bold">Rutina de Hoy</Text>
        <TouchableOpacity onPress={handleStartWorkout}>
        <Text className="text-blue-400 font-bold">Iniciar Ahora</Text>
        </TouchableOpacity>
        </View>

        <View className="bg-slate-800 rounded-xl p-1 border border-slate-700">
        {/* Item 1 */}
        <View className="flex-row items-center p-4 border-b border-slate-700/50">
        <View className="w-10 h-10 bg-slate-700 rounded-lg items-center justify-center mr-4">
        <Text className="text-blue-400 font-bold text-lg">1</Text>
        </View>
        <View className="flex-1">
        <Text className="text-white font-semibold text-base">Calentamiento Cardio</Text>
        <Text className="text-gray-400 text-xs">15 minutos • Cinta</Text>
        </View>
        <View className="bg-slate-900 rounded-full p-2">
        <Play size={16} color="#64748b" fill="#64748b" />
        </View>
        </View>

        {/* Item 2 */}
        <View className="flex-row items-center p-4">
        <View className="w-10 h-10 bg-slate-700 rounded-lg items-center justify-center mr-4">
        <Text className="text-blue-400 font-bold text-lg">2</Text>
        </View>
        <View className="flex-1">
        <Text className="text-white font-semibold text-base">Press de Banca</Text>
        <Text className="text-gray-400 text-xs">4 Series • 12 Repeticiones</Text>
        </View>
        <View className="bg-slate-900 rounded-full p-2">
        <Play size={16} color="#64748b" fill="#64748b" />
        </View>
        </View>
        </View>
        </View>
    );
};
