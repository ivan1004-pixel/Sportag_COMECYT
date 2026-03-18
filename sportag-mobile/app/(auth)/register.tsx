import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform,
  Animated,
  Keyboard
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useAuthStore } from '../../store/auth.store';
import { ArrowLeft, Eye, EyeOff, User, GraduationCap, Check, X, Mail, Lock } from 'lucide-react-native';
import clsx from 'clsx';

export default function RegisterScreen() {
  const router = useRouter();
  const registerAction = useAuthStore((state) => state.register);
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'MAESTRO' | 'ALUMNO'>('ALUMNO');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [loading, setLoading] = useState(false);
  
  // Validaciones en tiempo real
  const [emailValid, setEmailValid] = useState<boolean | null>(null);
  const [passwordMatch, setPasswordMatch] = useState<boolean | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);

  // Animaciones
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const roleScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Validación de email en tiempo real
  useEffect(() => {
    if (emailTouched && email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setEmailValid(emailRegex.test(email));
    }
  }, [email, emailTouched]);

  // Validación de coincidencia de contraseñas
  useEffect(() => {
    if (confirmTouched && confirmPassword) {
      setPasswordMatch(password === confirmPassword);
    }
  }, [password, confirmPassword, confirmTouched]);

  // Lógica de fuerza de contraseña mejorada
  useEffect(() => {
    let score = 0;
    if (!password) {
      setPasswordStrength(0);
      return;
    }
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 0.5;
    if (/\d/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 0.5;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    setPasswordStrength(Math.min(score, 4));
  }, [password]);

  const getStrengthLabel = () => {
    if (passwordStrength <= 1.5) return 'Muy Débil';
    if (passwordStrength <= 2.5) return 'Débil';
    if (passwordStrength <= 3.5) return 'Media';
    return 'Fuerte';
  };

  const getPasswordRequirements = () => [
    { met: password.length >= 8, text: 'Mínimo 8 caracteres' },
    { met: /[A-Z]/.test(password), text: 'Una mayúscula' },
    { met: /[0-9]/.test(password), text: 'Un número' },
    { met: /[^A-Za-z0-9]/.test(password), text: 'Un carácter especial' },
  ];

  const animateRoleSelection = () => {
    Animated.sequence([
      Animated.timing(roleScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(roleScale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleRegister = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert('Faltan datos', 'Por favor completa todos los campos.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Email inválido', 'Por favor ingresa un correo electrónico válido.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    if (passwordStrength < 2) {
      Alert.alert('Contraseña Insegura', 'Tu contraseña es muy débil. Sigue las recomendaciones.');
      return;
    }

    setLoading(true);
    try {
      await registerAction(fullName, email, password, role);
      Alert.alert(
        'Cuenta Creada', 
        'Tu registro fue exitoso. Ahora inicia sesión.',
        [{ text: 'Ir al Login', onPress: () => router.back() }]
      );
    } catch (error: any) {
      const msg = error.response?.status === 409 
        ? 'Este correo ya está registrado.' 
        : 'Ocurrió un error al registrarte.';
      Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-black">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 60, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          
          {/* Header con animación */}
          <TouchableOpacity 
            onPress={() => router.back()} 
            className="mb-8 p-3 bg-zinc-900 rounded-xl self-start border border-zinc-800"
            activeOpacity={0.7}
          >
            <ArrowLeft color="#a1a1aa" size={22} />
          </TouchableOpacity>

          <Animated.View 
            style={{ 
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }, { scale: scaleAnim }]
            }}
            className="mb-10"
          >
            <Text className="text-white text-4xl font-bold mb-3">Crea tu cuenta</Text>
            <Text className="text-zinc-500 text-base">Únete a Sportag y comienza tu viaje</Text>
          </Animated.View>

          <Animated.View 
            style={{ opacity: fadeAnim }}
            className="gap-6"
          >
            {/* Nombre Completo */}
            <View>
              <Text className="text-zinc-400 mb-3 font-medium text-sm">Nombre Completo</Text>
              <View className="flex-row items-center bg-zinc-900 rounded-xl border border-zinc-800">
                <View className="pl-4">
                  <User color="#52525b" size={20} />
                </View>
                <TextInput
                  className="flex-1 text-white p-4 text-base"
                  placeholder="Ej. Juan Pérez"
                  placeholderTextColor="#52525b"
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>
            </View>

            {/* Email con validación visual */}
            <View>
              <Text className="text-zinc-400 mb-3 font-medium text-sm">Correo Electrónico</Text>
              <View className={clsx(
                "flex-row items-center bg-zinc-900 rounded-xl border",
                emailValid === true && "border-green-600",
                emailValid === false && "border-red-600",
                emailValid === null && "border-zinc-800"
              )}>
                <View className="pl-4">
                  <Mail color="#52525b" size={20} />
                </View>
                <TextInput
                  className="flex-1 text-white p-4 text-base"
                  placeholder="juan@ejemplo.com"
                  placeholderTextColor="#52525b"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  onBlur={() => setEmailTouched(true)}
                />
                {emailValid === true && (
                  <View className="pr-4">
                    <Check color="#16a34a" size={20} />
                  </View>
                )}
                {emailValid === false && (
                  <View className="pr-4">
                    <X color="#dc2626" size={20} />
                  </View>
                )}
              </View>
              {emailValid === false && (
                <Text className="text-red-500 text-xs mt-2 ml-1">Email inválido</Text>
              )}
            </View>

            {/* Selector de Rol mejorado */}
            <View>
              <Text className="text-zinc-400 mb-3 font-medium text-sm">¿Qué eres?</Text>
              <Animated.View 
                style={{ transform: [{ scale: roleScale }] }}
                className="flex-row gap-4"
              >
                <TouchableOpacity 
                  onPress={() => {
                    setRole('ALUMNO');
                    animateRoleSelection();
                  }}
                  activeOpacity={0.8}
                  className={clsx(
                    "flex-1 p-5 rounded-xl border items-center",
                    role === 'ALUMNO' 
                      ? "bg-blue-600 border-blue-600" 
                      : "bg-zinc-900 border-zinc-800"
                  )}
                >
                  <View className="mb-3">
                    <User color={role === 'ALUMNO' ? '#ffffff' : '#71717a'} size={32} />
                  </View>
                  <Text className={clsx(
                    "font-semibold text-base",
                    role === 'ALUMNO' ? "text-white" : "text-zinc-500"
                  )}>
                    Alumno
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={() => {
                    setRole('MAESTRO');
                    animateRoleSelection();
                  }}
                  activeOpacity={0.8}
                  className={clsx(
                    "flex-1 p-5 rounded-xl border items-center",
                    role === 'MAESTRO' 
                      ? "bg-blue-600 border-blue-600" 
                      : "bg-zinc-900 border-zinc-800"
                  )}
                >
                  <View className="mb-3">
                    <GraduationCap color={role === 'MAESTRO' ? '#ffffff' : '#71717a'} size={32} />
                  </View>
                  <Text className={clsx(
                    "font-semibold text-base",
                    role === 'MAESTRO' ? "text-white" : "text-zinc-500"
                  )}>
                    Maestro
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            </View>

            {/* Contraseña con requisitos */}
            <View>
              <Text className="text-zinc-400 mb-3 font-medium text-sm">Contraseña</Text>
              <View className="flex-row items-center bg-zinc-900 rounded-xl border border-zinc-800">
                <View className="pl-4">
                  <Lock color="#52525b" size={20} />
                </View>
                <TextInput
                  className="flex-1 text-white p-4 text-base"
                  placeholder="Mínimo 8 caracteres"
                  placeholderTextColor="#52525b"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="pr-4">
                  {showPassword ? <EyeOff color="#71717a" size={20} /> : <Eye color="#71717a" size={20} />}
                </TouchableOpacity>
              </View>
              
              
              {password.length > 0 && (
                <View className="mt-4 gap-3">
                  {/* Barra de fortaleza segmentada */}
                  <View className="gap-2">
                    <View className="flex-row gap-2">
                      {[1, 2, 3, 4].map((segment) => (
                        <View 
                          key={segment}
                          className={clsx(
                            "flex-1 h-2 rounded-full",
                            passwordStrength >= segment 
                              ? passwordStrength <= 1.5 ? 'bg-red-500' :
                                passwordStrength <= 2.5 ? 'bg-orange-500' :
                                passwordStrength <= 3.5 ? 'bg-yellow-500' : 'bg-green-500'
                              : 'bg-zinc-800'
                          )}
                        />
                      ))}
                    </View>
                    <View className="flex-row justify-between items-center">
                      <Text className="text-xs text-zinc-500">Seguridad de contraseña</Text>
                      <Text className={clsx(
                        "text-xs font-semibold",
                        passwordStrength <= 1.5 ? 'text-red-500' : 
                        passwordStrength <= 2.5 ? 'text-orange-500' :
                        passwordStrength <= 3.5 ? 'text-yellow-500' : 'text-green-500'
                      )}>
                        {getStrengthLabel()}
                      </Text>
                    </View>
                  </View>

                  {/* Requisitos */}
                  <View className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 gap-2">
                    {getPasswordRequirements().map((req, idx) => (
                      <View key={idx} className="flex-row items-center gap-3">
                        <View className={clsx(
                          "w-5 h-5 rounded-full items-center justify-center",
                          req.met ? "bg-green-600" : "bg-zinc-800"
                        )}>
                          {req.met && <Check color="#ffffff" size={14} />}
                        </View>
                        <Text className={clsx(
                          "text-sm",
                          req.met ? "text-zinc-300" : "text-zinc-600"
                        )}>
                          {req.text}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </View>

            {/* Confirmar Contraseña con validación */}
            <View>
              <Text className="text-zinc-400 mb-3 font-medium text-sm">Confirmar Contraseña</Text>
              <View className={clsx(
                "flex-row items-center bg-zinc-900 rounded-xl border",
                passwordMatch === true && "border-green-600",
                passwordMatch === false && "border-red-600",
                passwordMatch === null && "border-zinc-800"
              )}>
                <View className="pl-4">
                  <Lock color="#52525b" size={20} />
                </View>
                <TextInput
                  className="flex-1 text-white p-4 text-base"
                  placeholder="Repite tu contraseña"
                  placeholderTextColor="#52525b"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  onBlur={() => setConfirmTouched(true)}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} className="pr-4">
                  {showConfirmPassword ? <EyeOff color="#71717a" size={20} /> : <Eye color="#71717a" size={20} />}
                </TouchableOpacity>
              </View>
              {passwordMatch === false && (
                <Text className="text-red-500 text-xs mt-2 ml-1">Las contraseñas no coinciden</Text>
              )}
              {passwordMatch === true && (
                <Text className="text-green-500 text-xs mt-2 ml-1">Las contraseñas coinciden</Text>
              )}
            </View>

            {/* Botón de registro mejorado */}
            <TouchableOpacity 
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.8}
              className={clsx(
                "p-4 rounded-xl items-center mt-2",
                loading ? 'bg-blue-600/50' : 'bg-blue-600'
              )}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-semibold text-base">Crear Cuenta</Text>
              )}
            </TouchableOpacity>
          </Animated.View>

          {/* Footer */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-zinc-500 text-sm">¿Ya tienes cuenta? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text className="text-blue-500 font-semibold text-sm">Inicia Sesión</Text>
              </TouchableOpacity>
            </Link>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}