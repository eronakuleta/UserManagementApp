import { StyleSheet } from "react-native";

export const userListStyles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 15, 
    backgroundColor: "#f4f6f8" 
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    alignItems: "center",
  },

  title: { 
    fontSize: 20, 
    fontWeight: "bold", 
    color: "#333" 
  },

  addBtn: {
    backgroundColor: "#2e7d32",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },

  btnText: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 16 
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 6,
    backgroundColor: "#fff",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#0066cc",
    padding: 12,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    width: "100%",
  },

  tableHeaderText: {
    color: "white",
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },

  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#eee",
    padding: 12,
    alignItems: "center",
    width: "100%",
  },

  tableCell: {
    flex: 1,
    textAlign: "center",
    color: "#444",
    alignItems: "center",       
    justifyContent: "center",   
  },

  editBtn: {
    backgroundColor: "#0066cc",
    width: 42,
    height: 42,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8, 
  },

  deleteBtn: {
    backgroundColor: "#cc0000",
    width: 42,
    height: 42,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
});
