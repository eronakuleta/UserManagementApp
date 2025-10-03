import { Formik } from "formik";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { addUser } from "../../store/usersSlice";
import { addUserStyles as styles } from "./styles";

const AddUser = ({ navigation }) => {
  const dispatch = useDispatch();

  return (
    <Formik
      initialValues={{ name: "", email: "", company: "" }}
      validationSchema={Yup.object({
        name: Yup.string().required("Name is required"),
        email: Yup.string().email("Invalid email").required("Email is required"),
      })}
      onSubmit={(values, { resetForm }) => {
        const newUser = {
          id: Date.now(),
          ...values,
          company: { name: values.company },
        };
        dispatch(addUser(newUser));
        Alert.alert("✅ Success", "User added successfully!");
        resetForm();
        navigation.goBack();
      }}
    >
      {({ handleChange, handleSubmit, values, errors }) => (
        <View style={styles.container}>
          <View style={styles.card}>
            <Text style={styles.title}>➕ Add New User</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter name"
              value={values.name}
              onChangeText={handleChange("name")}
            />
            {errors.name && <Text style={styles.error}>{errors.name}</Text>}

            <TextInput
              style={styles.input}
              placeholder="Enter email"
              value={values.email}
              onChangeText={handleChange("email")}
            />
            {errors.email && <Text style={styles.error}>{errors.email}</Text>}

            <TextInput
              style={styles.input}
              placeholder="Enter company"
              value={values.company}
              onChangeText={handleChange("company")}
            />

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Add User</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </Formik>
  );
};

export default AddUser;
