import { useEffect, useState } from "react";
import { Alert, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import UserCard from "../../components/UserCard"; 
import { deleteUser, setUsers } from "../../store/usersSlice";
import { userListStyles as styles } from "./styles";

const UserList = ({ navigation }) => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.list);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (users.length === 0) {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => dispatch(setUsers(data)))
        .catch((err) => console.log("Error:", err));
    }
  }, []);

  const handleDelete = (id) => {
    if (Platform.OS === "web") {
      if (window.confirm("Are you sure you'll delete this user?")) {
        dispatch(deleteUser(id));
      }
    } else {
      Alert.alert("Delete", "Are you sure?", [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", onPress: () => dispatch(deleteUser(id)) },
      ]);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>List of Users</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate("AddUser")}
        >
          <Text style={styles.btnText}>➕ Add User</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <TextInput
        style={styles.input}
        placeholder="🔍 Search by name or email"
        value={search}
        onChangeText={setSearch}
      />

      {/* Table */}
      <ScrollView>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHeaderText, { flex: 2 }]}>Name</Text>
          <Text style={[styles.tableHeaderText, { flex: 2 }]}>Email</Text>
          <Text style={[styles.tableHeaderText, { flex: 2 }]}>Company</Text>
          <Text style={[styles.tableHeaderText, { flex: 1 }]}>Actions</Text>
        </View>

        {/* Table Rows */}
        {filteredUsers.length > 0 ? (
          filteredUsers.map((item, index) => (
            <UserCard
              key={item.id}
              user={item}
              index={index}
              onEdit={() => navigation.navigate("UserDetails", { user: item })}
              onDelete={() => handleDelete(item.id)}
            />
          ))
        ) : (
          <Text style={{ padding: 15, color: "#555" }}>No users were found...</Text>
        )}
      </ScrollView>
    </View>
  );
};

export default UserList;
