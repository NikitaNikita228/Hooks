import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import { createStyles } from "@/styles/index.style";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
 
export const NoteInput = () => {
  const { colors } = useTheme();
  const [text, setText] = useState<string>("");
  const homeStyles = createStyles(colors);
  const createNote = useMutation(api.notes.createNote);
 
  const handleAddNote = async () => {
    if (!text.trim()) return;
    await createNote({
      title: text.trim(),
      completed: false,
    });
  };
 
  return (
    <View style={homeStyles.inputSection}>
      <View style={homeStyles.inputWrapper}>
        <TextInput
          style={homeStyles.input}
          value={text}
          onChangeText={setText}
          placeholderTextColor={colors.textMuted}
        />
 
        <TouchableOpacity
          style={[
            homeStyles.addButton,
            !text.trim() && homeStyles.addButtonDisabled,
          ]}
          disabled={!text.trim()}
          onPress={handleAddNote}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};