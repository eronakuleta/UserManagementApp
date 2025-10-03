import { StyleSheet } from "react-native";

export const userCardStyles = StyleSheet.create({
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
  btnText: { color: "#fff", fontSize: 16 },
});
