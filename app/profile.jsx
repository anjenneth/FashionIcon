import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  ScrollView,
  TextInput,
} from "react-native";
import { auth, db } from "../firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

export default function ProfileScreen() {
  const [wishlist, setWishlist] = useState([]);
  const [wishName, setWishName] = useState("");
  const [wishPrice, setWishPrice] = useState("");
  const [wishImage, setWishImage] = useState("");
  const [editId, setEditId] = useState(null); // track editing item
  const user = auth.currentUser;

  // Load wishlist
  const loadWishlist = async () => {
    if (!user) return;
    const snapshot = await getDocs(collection(db, "users", user.uid, "wishlist"));
    setWishlist(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    loadWishlist();
  }, [user]);

  // Add or update wishlist item
  const saveWishlist = async () => {
    if (!user) {
      Alert.alert("Error", "You must be signed in.");
      return;
    }
    if (!wishName || !wishPrice) {
      Alert.alert("Error", "Please enter name and price.");
      return;
    }

    if (editId) {
      // update existing
      await updateDoc(doc(db, "users", user.uid, "wishlist", editId), {
        name: wishName,
        price: parseFloat(wishPrice),
        image: wishImage || "https://via.placeholder.com/70",
      });
      Alert.alert("Updated!", "Wishlist item updated successfully.");
    } else {
      // add new
      await addDoc(collection(db, "users", user.uid, "wishlist"), {
        name: wishName,
        price: parseFloat(wishPrice),
        image: wishImage || "https://via.placeholder.com/70",
      });
      Alert.alert("Added!", "Wishlist item added successfully.");
    }

    setWishName("");
    setWishPrice("");
    setWishImage("");
    setEditId(null);
    loadWishlist();
  };

  // Delete wishlist item
  const deleteWishlist = async (id) => {
    if (!user) return;
    await deleteDoc(doc(db, "users", user.uid, "wishlist", id));
    loadWishlist();
  };

  // Start editing
  const startEdit = (item) => {
    setWishName(item.name);
    setWishPrice(String(item.price));
    setWishImage(item.image);
    setEditId(item.id);
  };

  // If user is not logged in
  if (!user) {
    return (
      <View style={styles.centered}>
        <Text style={styles.warning}>⚠️ Please log in to view your profile.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <Image
          source={{
            uri: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg",
          }}
          style={styles.avatar}
        />
        <Text style={styles.username}>{user.email}</Text>
      </View>

      {/* Wishlist Section */}
      <Text style={styles.sectionTitle}>My Wishlist</Text>

      {/* Input Form */}
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Item name"
          value={wishName}
          onChangeText={setWishName}
        />
        <TextInput
          style={styles.input}
          placeholder="Price"
          keyboardType="numeric"
          value={wishPrice}
          onChangeText={setWishPrice}
        />
        <TextInput
          style={styles.input}
          placeholder="Image URL (optional)"
          value={wishImage}
          onChangeText={setWishImage}
        />
        <TouchableOpacity style={styles.addBtn} onPress={saveWishlist}>
          <Text style={styles.addText}>
            {editId ? "💾 Update Item" : "+ Add to Wishlist"}
          </Text>
        </TouchableOpacity>
        {editId && (
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => {
              setWishName("");
              setWishPrice("");
              setWishImage("");
              setEditId(null);
            }}
          >
            <Text style={styles.cancelText}>Cancel Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Wishlist Items */}
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.info}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>${item.price}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => startEdit(item)}
              >
                <Text style={styles.actionText}>✎</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteWishlist(item.id)}
              >
                <Text style={styles.actionText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#fff" },
  centered: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 100 },
  warning: { fontSize: 16, color: "red" },
  profileHeader: { alignItems: "center", marginBottom: 16 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 6 },
  username: { fontSize: 16, fontWeight: "600" },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginVertical: 8 },
  inputBox: { marginBottom: 12, backgroundColor: "#f0f0f0", padding: 8, borderRadius: 8 },
  input: {
    backgroundColor: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: "#ccc",
    fontSize: 14,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 8,
    marginVertical: 4,
    alignItems: "center",
    elevation: 1,
  },
  productImage: { width: 50, height: 50, borderRadius: 6, marginRight: 8 },
  info: { flex: 1, justifyContent: "center" },
  productName: { fontSize: 14, fontWeight: "600" },
  productPrice: { fontSize: 12, color: "#555" },
  actions: { flexDirection: "row" },
  editBtn: {
    backgroundColor: "#ffaa00",
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
  },
  deleteBtn: {
    backgroundColor: "#ff4444",
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
  },
  actionText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  addBtn: {
    backgroundColor: "#007bff",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 6,
  },
  addText: { color: "#fff", fontWeight: "600", fontSize: 14 },
  cancelBtn: { marginTop: 6, alignItems: "center" },
  cancelText: { color: "red", fontWeight: "600" },
});
