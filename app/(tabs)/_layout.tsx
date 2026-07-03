import useTheme from "@/hooks/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,

        headerStyle: {
          backgroundColor: colors.surface,
        },

        headerTintColor: colors.text,

        headerTitleStyle: {
          fontWeight: "700",
        },

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,

        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
      }}
    >
      <Tabs.Screen
    name="index"
    options={{
        title:"News",
        tabBarIcon:({color,size})=>(
            <Ionicons
                name="newspaper"
                color={color}
                size={size}
            />
        )
    }}
/>

      <Tabs.Screen
          name="settings"
          options={{
              title:"Settings",
              tabBarIcon:({color,size})=>(
                  <Ionicons
                      name="settings"
                      color={color}
                      size={size}
                  />
              )
          }}
      />
    </Tabs>
  );
}
