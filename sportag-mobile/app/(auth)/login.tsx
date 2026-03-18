import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useAuthStore } from '../../store/auth.store';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react-native';

export default function LoginScreen() {
  const router = useRouter();
  // Traemos la función de iniciar sesión del Store
  const signIn = useAuthStore((state) => state.signIn);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    // 1. Validaciones básicas
    if (!email || !password) {
      Alert.alert('Faltan datos', 'Por favor completa todos los campos');
      return;
    }

    console.log("🟡 [LOGIN] Iniciando proceso...");
    setLoading(true);

    try {
      // 2. Intentamos loguear (Esto guarda el token y el usuario en el celular)
      await signIn(email, password);

      console.log("🟢 [LOGIN] ¡Éxito! Redirigiendo al Dashboard...");

      // 3. REDIRECCIÓN CLAVE
      // Nos vamos a la carpeta (tabs). El archivo index.tsx de esa carpeta
      // se encargará de mostrar el componente de Maestro o Alumno automáticamente.
      router.replace('/(tabs)' as any);

    } catch (error: any) {
      console.error("🔴 [LOGIN ERROR]:", error);

      // Manejo de errores amigable
      let mensajeError = 'Ocurrió un error inesperado.';

      if (error.message?.includes('Network Error')) {
        mensajeError = 'Error de conexión. Verifica que tu celular y PC estén en la misma red y la IP en lib/api.ts sea correcta.';
      } else if (error.response?.status === 401) {
        mensajeError = 'Correo o contraseña incorrectos.';
      } else if (error.response?.status === 404) {
        mensajeError = 'Usuario no encontrado.';
      }

      Alert.alert('Error al ingresar', mensajeError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-slate-900 p-6 justify-center">
    {/* Botón para volver al inicio */}
    <Link href="/" asChild>
    <TouchableOpacity className="absolute top-12 left-6 p-2 bg-slate-800 rounded-full z-10">
    <ArrowLeft color="white" size={24} />
    </TouchableOpacity>
    </Link>

    <View className="mb-10">
    <Text className="text-white text-4xl font-bold mb-2">Hola de nuevo</Text>
    <Text className="text-gray-400 text-lg">Inicia sesión para continuar</Text>
    </View>

    <View className="space-y-4">
    {/* Campo Email */}
    <View>
    <Text className="text-gray-300 mb-2 font-medium">Correo Electrónico</Text>
    <TextInput
    className="bg-slate-800 text-white p-4 rounded-xl border border-slate-700 focus:border-blue-500"
    placeholder="usuario@sportag.com"
    placeholderTextColor="#64748b"
    autoCapitalize="none"
    keyboardType="email-address"
    value={email}
    onChangeText={setEmail}
    />
    </View>

    {/* Campo Contraseña con Ojito */}
    <View>
    <Text className="text-gray-300 mb-2 font-medium">Contraseña</Text>
    <View className="flex-row items-center bg-slate-800 rounded-xl border border-slate-700 focus:border-blue-500">
    <TextInput
    className="flex-1 text-white p-4"
    placeholder="••••••••"
    placeholderTextColor="#64748b"
    secureTextEntry={!showPassword}
    value={password}
    onChangeText={setPassword}
    />
    <TouchableOpacity
    onPress={() => setShowPassword(!showPassword)}
    className="pr-4"
    >
    {showPassword ? (
      <EyeOff color="#94a3b8" size={24} />
    ) : (
      <Eye color="#94a3b8" size={24} />
    )}
    </TouchableOpacity>
    </View>
    </View>

    {/* Botón Principal */}
    <TouchableOpacity
    onPress={handleLogin}
    disabled={loading}
    className={`bg-blue-600 p-4 rounded-xl items-center mt-6 ${loading ? 'opacity-70' : ''}`}
    >
    {loading ? (
      <ActivityIndicator color="white" />
    ) : (
      <Text className="text-white font-bold text-lg">Iniciar Sesión</Text>
    )}
    </TouchableOpacity>
    </View>

    <View className="flex-row justify-center mt-8">
    <Text className="text-gray-400">¿No tienes cuenta? </Text>
    <Link href="/(auth)/register">
    <Text className="text-blue-400 font-bold">Regístrate</Text>
    </Link>
    </View>
    </View>
  );
}
