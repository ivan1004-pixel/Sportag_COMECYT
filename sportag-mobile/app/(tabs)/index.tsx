import React from 'react';
import { View, ActivityIndicator, ScrollView } from 'react-native';
import { useAuthStore } from '../../store/auth.store';

// Importamos los componentes del dashboard
import { TeacherDashboard } from '../../components/dashboard/TeacherDashboard';
import { StudentDashboard } from '../../components/dashboard/StudentDashboard';

export default function DashboardManager() {
    const { user } = useAuthStore();

    // Si no hay usuario cargado, mostramos cargando
    if (!user) {
        return (
            <View className="flex-1 bg-slate-900 justify-center items-center">
            <ActivityIndicator size="large" color="#3b82f6" />
            </View>
        );
    }

    return (
        <View className="flex-1 bg-slate-900">
        {/* Usamos ScrollView para que si el contenido es muy largo,
            se pueda bajar con el dedo.
            */}
            <ScrollView
            contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
            showsVerticalScrollIndicator={false}
            >

            {/* RENDERIZADO CONDICIONAL */}
            {user.role === 'MAESTRO' ? (
                <TeacherDashboard />
            ) : (
                <StudentDashboard />
            )}

            </ScrollView>
            </View>
    );
}
