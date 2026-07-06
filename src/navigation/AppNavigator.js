import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../theme/theme";
import SplashScreen from "../screens/SplashScreen";
import HomeScreen from "../screens/HomeScreen";
import CoursesScreen from "../screens/CoursesScreen";
import CourseDetailScreen from "../screens/CourseDetailScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const linking = {
  prefixes: ["eduguide://", "panduanakademik://"],
  config: {
    screens: {
      Main: {
        screens: {
          MainTabs: {
            screens: {
              Home: "home",
              Courses: "courses",
              Profile: "profile",
              Settings: "settings"
            }
          }
        }
      },
      CourseDetail: "course/:courseId"
    }
  }
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 8
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: "home-variant",
            Courses: "book-open-page-variant",
            Profile: "account-circle",
            Settings: "cog"
          };
          return <MaterialCommunityIcons name={icons[route.name]} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Home" }} />
      <Tab.Screen name="Courses" component={CoursesScreen} options={{ title: "Mata Kuliah" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: "Profil" }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: "Pengaturan" }} />
    </Tab.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.onPrimary,
        drawerActiveTintColor: colors.primary
      }}
    >
      <Drawer.Screen name="MainTabs" component={MainTabs} options={{ title: "Panduan Akademik" }} />
      <Drawer.Screen name="Profil Mahasiswa" component={ProfileScreen} />
      <Drawer.Screen name="Pengaturan" component={SettingsScreen} />
    </Drawer.Navigator>
  );
}

function SplashRoute({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Main");
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return <SplashScreen />;
}

export default function AppNavigator() {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashRoute} />
        <Stack.Screen name="Main" component={DrawerNavigator} />
        <Stack.Screen
          name="CourseDetail"
          component={CourseDetailScreen}
          options={{
            headerShown: true,
            title: "Detail Mata Kuliah",
            headerStyle: { backgroundColor: colors.primary },
            headerTintColor: colors.onPrimary
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
