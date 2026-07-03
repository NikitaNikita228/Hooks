import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { createStyles } from "@/styles/index.style";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
 
interface ItemNoteProps{
    completed: boolean,
    title: string,
    id: Id<'notes'>
}
 
export function ItemNote({completed, title, id}: ItemNoteProps) {
    const { colors } = useTheme()
    const homeStyles = createStyles(colors);
    const deleteNote = useMutation(api.notes.deleteNote)
    const toggleNote = useMutation(api.notes.toggleNote)
    const updateNote = useMutation(api.notes.updateNote)
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(title)
 
    const handleRemoveNote = async (id: Id<"notes">) => {
        await deleteNote({ id });
    };
 
    const handleSave = async () => {
        if (!editText.trim()) return;
        await updateNote({id, title: editText.trim()})
        setIsEditing(false)
    }
 
    const handleCancel = () => {
        setEditText(title)
        setIsEditing(false)
    }
 
    const handleStartEdit = () => {
        setEditText(title)
        setIsEditing(true)
    }
 
    return (
        <View style={homeStyles.todoItemWrapper}>
            <View style={homeStyles.todoItem}>
                <TouchableOpacity style={homeStyles.checkbox} onPress={() => toggleNote({id})} disabled={isEditing}>
                    <View
                        style={[
                        homeStyles.checkboxInner,
                        {
                            borderColor: completed ? "transparent" : colors.border,
                            backgroundColor: completed ? colors.success : colors.textMuted,
                        },
                        ]}
                    >
                        {completed && <Ionicons name="checkmark" size={18} color="#fff" />}
                    </View>
                </TouchableOpacity>
                <View style={homeStyles.todoTextContainer}>
                    {isEditing ?
                        (<TextInput
                            value={editText}
                            onChangeText={setEditText}
                            autoFocus={true}
                            placeholder="Type in new note title "
                            placeholderTextColor={colors.textMuted}
                            style={homeStyles.todoInput}
                        />) :
                        (<Text
                        style={[
                            homeStyles.todoText,
                            completed && {
                            textDecorationLine: "line-through",
                            color: colors.textMuted,
                            opacity: 0.6,
                            }]}
                        >
                            {title}
                        </Text>)
                    }
 
                <View style={homeStyles.todoActions}>
                    { isEditing ? (
                    <>
                        <TouchableOpacity
                            onPress={handleSave}
                            activeOpacity={0.8}
                        >
                            <View style={homeStyles.saveButton}>
                                <Ionicons name="checkmark-outline" size={20} color="#fff" />
                            </View>
                       </TouchableOpacity>
 
                       <TouchableOpacity
                            onPress={handleCancel}
                            activeOpacity={0.8}
                        >
                            <View style={homeStyles.cancelButton}>
                                <Ionicons name="close-outline" size={20} color="#fff" />
                            </View>
                       </TouchableOpacity>
                    </>) :
                   
                    (<>
                        <TouchableOpacity
                            onPress={handleStartEdit}
                            activeOpacity={0.8}
                        >
                            <View style={homeStyles.editButton}>
                                <Ionicons name="pencil-outline" size={20} color="#fff" />
                            </View>
                       </TouchableOpacity>
 
                       <TouchableOpacity
                            onPress={() => {
                            handleRemoveNote(id);
                            }}
                            activeOpacity={0.8}
                        >
                            <View style={homeStyles.actionButton}>
                                <Ionicons name="trash-outline" size={20} color="#fff" />
                            </View>
                       </TouchableOpacity>
                    </>
                    )}
 
                </View>
              </View>
            </View>
        </View>
    )
   
}