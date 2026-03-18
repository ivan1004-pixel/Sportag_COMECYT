import React, { useEffect, useRef, useState } from 'react';
import { Text, View, TouchableOpacity, Animated, Dimensions, StatusBar, ScrollView } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Zap, Trophy, Users, Target, ArrowRight, Sparkles, TrendingUp } from 'lucide-react-native';
import clsx from 'clsx';

const { width, height } = Dimensions.get('window');

export default function Index() {
  const router = useRouter();

  // Animaciones
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // Estados para efectos interactivos
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    // Animación de entrada
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Animación de pulso continuo
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Animación de flotación
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Rotación continua para elementos decorativos
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 20000,
        useNativeDriver: true,
      })
    ).start();

    // Cambio automático de features
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const features = [
    { icon: Zap, title: 'Velocidad', desc: 'Rendimiento extremo', color: '#eab308' },
    { icon: Trophy, title: 'Logros', desc: 'Alcanza tus metas', color: '#f59e0b' },
    { icon: Users, title: 'Comunidad', desc: 'Conecta con otros', color: '#3b82f6' },
    { icon: Target, title: 'Precisión', desc: 'Análisis detallado', color: '#8b5cf6' },
  ];

  return (
    <View className="flex-1 bg-black">
    <StatusBar barStyle="light-content" />

    {/* Fondo con gradientes animados */}
    <View className="absolute inset-0">
    <Animated.View
    className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
    style={{
      transform: [{ rotate: spin }, { scale: pulseAnim }],
    }}
    />
    <Animated.View
    className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
    style={{
      transform: [{ rotate: spin }, { scale: pulseAnim }],
    }}
    />
    </View>

    <ScrollView
    contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 60, paddingBottom: 40 }}
    showsVerticalScrollIndicator={false}
    >

    {/* Hero Section */}
    <Animated.View
    style={{
      opacity: fadeAnim,
      transform: [
        { translateY: slideUpAnim },
        { scale: scaleAnim }
      ],
    }}
    className="items-center mb-12"
    >
    {/* Logo Badge Animado */}
    <Animated.View
    className="mb-8 relative"
    style={{ transform: [{ translateY: floatAnim }] }}
    >
    <View className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl items-center justify-center shadow-2xl shadow-blue-500/50">
    <Zap color="#ffffff" size={48} strokeWidth={2.5} />
    <View className="absolute -top-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-black" />
    </View>

    {/* Anillos decorativos */}
    <Animated.View
    className="absolute inset-0 border-2 border-blue-500/30 rounded-3xl"
    style={{ transform: [{ scale: pulseAnim }] }}
    />
    <Animated.View
    className="absolute -inset-2 border border-purple-500/20 rounded-3xl"
    style={{ transform: [{ scale: pulseAnim }] }}
    />
    </Animated.View>

    {/* Título Principal */}
    <View className="items-center">
    <View className="flex-row items-center gap-2 mb-3">
    <Sparkles color="#eab308" size={24} />
    <Text className="text-5xl font-black text-white tracking-tight">
    Sportag
    </Text>
    <View className="bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1 rounded-full">
    <Text className="text-white text-xs font-bold">2.0</Text>
    </View>
    </View>

    <Text className="text-zinc-400 text-lg text-center max-w-sm">
    La plataforma definitiva para{' '}
    <Text className="text-blue-500 font-semibold">deportistas</Text> y{' '}
    <Text className="text-purple-500 font-semibold">entrenadores</Text>
    </Text>
    </View>
    </Animated.View>

    {/* Features Grid */}
    <Animated.View
    style={{ opacity: fadeAnim }}
    className="mb-10"
    >
    <Text className="text-white text-xl font-bold mb-6 text-center">
    Características Premium
    </Text>

    <View className="gap-4">
    {/* Primera fila */}
    <View className="flex-row gap-4">
    {features.slice(0, 2).map((feature, index) => {
      const Icon = feature.icon;
      const isActive = activeFeature === index;

      return (
        <TouchableOpacity
        key={index}
        onPress={() => setActiveFeature(index)}
        activeOpacity={0.8}
        className={clsx(
          "flex-1 p-5 rounded-2xl border",
          isActive
          ? "bg-zinc-900 border-blue-600"
          : "bg-zinc-900/50 border-zinc-800"
        )}
        >
        <View className={clsx(
          "w-14 h-14 rounded-xl items-center justify-center mb-4",
          isActive ? "bg-blue-600" : "bg-zinc-800"
        )}>
        <Icon
        color={isActive ? "#ffffff" : feature.color}
        size={28}
        strokeWidth={2.5}
        />
        </View>
        <Text className={clsx(
          "font-bold text-base mb-2",
          isActive ? "text-white" : "text-zinc-400"
        )}>
        {feature.title}
        </Text>
        <Text className="text-zinc-600 text-sm">{feature.desc}</Text>

        {isActive && (
          <View className="absolute top-3 right-3">
          <View className="w-2 h-2 bg-blue-500 rounded-full" />
          </View>
        )}
        </TouchableOpacity>
      );
    })}
    </View>

    {/* Segunda fila */}
    <View className="flex-row gap-4">
    {features.slice(2, 4).map((feature, index) => {
      const Icon = feature.icon;
      const actualIndex = index + 2;
      const isActive = activeFeature === actualIndex;

      return (
        <TouchableOpacity
        key={actualIndex}
        onPress={() => setActiveFeature(actualIndex)}
        activeOpacity={0.8}
        className={clsx(
          "flex-1 p-5 rounded-2xl border",
          isActive
          ? "bg-zinc-900 border-blue-600"
          : "bg-zinc-900/50 border-zinc-800"
        )}
        >
        <View className={clsx(
          "w-14 h-14 rounded-xl items-center justify-center mb-4",
          isActive ? "bg-blue-600" : "bg-zinc-800"
        )}>
        <Icon
        color={isActive ? "#ffffff" : feature.color}
        size={28}
        strokeWidth={2.5}
        />
        </View>
        <Text className={clsx(
          "font-bold text-base mb-2",
          isActive ? "text-white" : "text-zinc-400"
        )}>
        {feature.title}
        </Text>
        <Text className="text-zinc-600 text-sm">{feature.desc}</Text>

        {isActive && (
          <View className="absolute top-3 right-3">
          <View className="w-2 h-2 bg-blue-500 rounded-full" />
          </View>
        )}
        </TouchableOpacity>
      );
    })}
    </View>
    </View>
    </Animated.View>

    {/* CTA Section */}
    <Animated.View
    style={{
      opacity: fadeAnim,
      transform: [{ scale: scaleAnim }]
    }}
    className="gap-4"
    >
    {/* Botón Principal */}
    <TouchableOpacity
    onPress={() => router.push('/(auth)/login')}
    activeOpacity={0.9}
    className="bg-gradient-to-r from-blue-600 to-purple-600 p-5 rounded-2xl flex-row items-center justify-center gap-3 shadow-2xl shadow-blue-500/50"
    >
    <Text className="text-white font-bold text-lg">Comenzar Ahora</Text>
    <ArrowRight color="#ffffff" size={24} strokeWidth={3} />
    </TouchableOpacity>

    {/* Botón Secundario */}
    <View className="flex-row gap-3">
    <TouchableOpacity
    onPress={() => router.push('/(auth)/register')}
    activeOpacity={0.8}
    className="flex-1 bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex-row items-center justify-center gap-2"
    >
    <Users color="#71717a" size={20} />
    <Text className="text-zinc-300 font-semibold">Registrarse</Text>
    </TouchableOpacity>

    <TouchableOpacity
    activeOpacity={0.8}
    className="flex-1 bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex-row items-center justify-center gap-2"
    >
    <TrendingUp color="#71717a" size={20} />
    <Text className="text-zinc-300 font-semibold">Ver Demo</Text>
    </TouchableOpacity>
    </View>

    {/* Badge de Confianza */}
    <View className="flex-row items-center justify-center gap-2 mt-4 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
    <View className="w-2 h-2 bg-green-500 rounded-full" />
    <Text className="text-zinc-500 text-xs">
    Sistema 100% seguro y encriptado
    </Text>
    </View>
    </Animated.View>

    {/* Footer */}
    <View className="items-center mt-8 gap-3">
    <Text className="text-zinc-600 text-xs">Versión 2.0.0 Beta</Text>
    <View className="flex-row gap-4">
    <Text className="text-zinc-700 text-xs">Términos</Text>
    <Text className="text-zinc-700 text-xs">•</Text>
    <Text className="text-zinc-700 text-xs">Privacidad</Text>
    <Text className="text-zinc-700 text-xs">•</Text>
    <Text className="text-zinc-700 text-xs">Ayuda</Text>
    </View>
    </View>

    </ScrollView>
    </View>
  );
}
