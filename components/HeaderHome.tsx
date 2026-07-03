import useTheme from "../hooks/useTheme";
import { createStyles } from "@/styles/index.style";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
 
interface HeaderProps{
    total: number,
    completed: number
}
 
export function Header({total, completed}: HeaderProps) {
    const { colors } = useTheme()
    const homeStyles = createStyles(colors);
    const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0
 
    return (
      <View style={homeStyles.header}>
        <View style={homeStyles.titleContainer}>
          <View style={homeStyles.iconContainer}>
            <Ionicons name="flash-outline" size={28} color="#fff" />
          </View>
 
          <View style={homeStyles.titleTextContainer}>
            <Text style={homeStyles.title}>Today&apos;s Tasks</Text>
            <Text style={homeStyles.subtitle}>{completed} of {total} completed</Text>
          </View>
        </View>
        <View style={homeStyles.progressContainer}>
        <View style={homeStyles.progressBarContainer}>
          <View style={homeStyles.progressBar}>
            <View
              style={[homeStyles.progressFill, { width: `${progressPercentage}%` }]}
            />
          </View>
          <Text style={homeStyles.progressText}>{progressPercentage}%</Text>
        </View>
      </View>
      </View>
    )
}