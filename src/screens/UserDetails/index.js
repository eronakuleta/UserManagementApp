import { useState } from "react";
import { Alert, Image, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import { deleteUser, updateUser } from "../../store/usersSlice";
import { userDetailsStyles as styles } from "./styles"; 

const UserDetails = ({ route, navigation }) => {
  const { user } = route.params;
  const dispatch = useDispatch();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [company, setCompany] = useState(user.company?.name || "");

  const showMessage = (title, message) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const handleUpdate = () => {
    dispatch(updateUser({ id: user.id, name, email, company }));
    showMessage("✅ Success", "User updated successfully!");
    navigation.goBack();
  };

  const handleDelete = () => {
    if (Platform.OS === "web") {
      const confirm = window.confirm(`Are you sure you want to delete ${user.name}?`);
      if (confirm) {
        dispatch(deleteUser(user.id));
        showMessage("🗑️ Deleted", "User deleted successfully!");
        navigation.goBack();
      }
    } else {
      Alert.alert(
        "⚠️ Confirm Delete",
        `Are you sure you want to delete ${user.name}?`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => {
              dispatch(deleteUser(user.id));
              showMessage("🗑️ Deleted", "User deleted successfully!");
              navigation.goBack();
            },
          },
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Avatar */}
        <Image
          source={{
            uri: `https://ui-avatars.com/api/?name=${encodeURIComponent(
              name
            )}&background=1976D2&color=fff&size=100`,
          }}
          style={styles.avatar}
        />

        {/* Emri */}
        <Text style={styles.title}>{name}</Text>

        {/* Info extra nga API */}
        <Text style={styles.detailText}>📍 Address: {user.address?.street}, {user.address?.city}</Text>
        <Text style={styles.detailText}>📞 Phone: {user.phone}</Text>
        <Text style={styles.detailText}>🌐 Website: {user.website}</Text>

        {/* Editable fields */}
        <TextInput style={styles.input} value={name} onChangeText={setName} />
        <TextInput style={styles.input} value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} value={company} onChangeText={setCompany} />

        {/* Buttons */}
        <View style={styles.buttons}>
          <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
            <Text style={styles.btnText}>UPDATE ✅</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
            <Text style={styles.btnText}>DELETE 🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default UserDetails;
