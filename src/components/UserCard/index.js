import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { userCardStyles as styles } from "./styles";

const UserCard = ({ user, index, onEdit, onDelete }) => {
  return (
    <View
      style={[
        styles.tableRow,
        { backgroundColor: index % 2 === 0 ? "#fff" : "#f1f3f6" },
      ]}
    >
      <Text style={[styles.tableCell, { flex: 2 }]}>{user.name}</Text>
      <Text style={[styles.tableCell, { flex: 2 }]}>{user.email}</Text>
      <Text style={[styles.tableCell, { flex: 2 }]}>{user.company?.name}</Text>

      <View style={[styles.tableCell, { flexDirection: "row", flex: 1, justifyContent: "center" }]}>
        <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
          <Text style={styles.btnText}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
          <Text style={styles.btnText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UserCard;
