import React from "react";
import { Link } from "expo-router";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";

export default function NikeApp() {
  return (
    <ScrollView style={styles.container}>
      {/* Navigation */}
      <View style={styles.navbar}>
        <Image
          source={{
            uri: "https://static.nike.com/a/images/t_default/f3fb2a36-df8e-4d8b-99e4-5a6d8e7b8f5d/swoosh-logo-black.png",
          }}
          style={styles.logo}
        />
        <Text style={styles.navText}>New & Featured</Text>
        <Text style={styles.navText}>Men</Text>
        <Text style={styles.navText}>Women</Text>
        <Text style={styles.navText}>Kids</Text>
        <Text style={styles.navText}>Sale</Text>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <View style={styles.heroTextBox}>
          <Text style={styles.heroTitle}>New Air Max Pulse</Text>
          <Text style={styles.heroSubtitle}>
            Rooted to the city. Designed for the grind.
          </Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.shopBtn}>
              <Text style={styles.shopBtnText}>Shop</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.exploreBtn}>
              <Text style={styles.exploreBtnText}>Explore</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Image
          source={{ uri: "http://static.photos/sport/1200x630/1" }}
          style={styles.heroImg}
        />
      </View>

      {/* Featured Products */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Products</Text>
        <View style={styles.grid}>
          {[
            {
              name: "Nike Air Force 1",
              category: "Men's Shoes",
              price: "₱5,995",
              img: "http://static.photos/sport/640x360/2",
            },
            {
              name: "Nike Dunk Low",
              category: "Women's Shoes",
              price: "₱5,295",
              img: "http://static.photos/sport/640x360/3",
            },
            {
              name: "Nike Air Max 90",
              category: "Men's Shoes",
              price: "₱7,295",
              img: "http://static.photos/sport/640x360/4",
            },
            {
              name: "Nike Revolution 6",
              category: "Kids' Running Shoes",
              price: "₱2,695",
              img: "http://static.photos/sport/640x360/5",
            },
          ].map((p, i) => (
            <View key={i} style={styles.card}>
              <Image source={{ uri: p.img }} style={styles.cardImg} />
              <Text style={styles.cardTitle}>{p.name}</Text>
              <Text style={styles.cardCategory}>{p.category}</Text>
              <Text style={styles.cardPrice}>{p.price}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <View style={styles.grid}>
          {[
            { name: "Men", img: "http://static.photos/sport/1024x576/6" },
            { name: "Women", img: "http://static.photos/sport/1024x576/7" },
            { name: "Kids", img: "http://static.photos/sport/1024x576/8" },
          ].map((c, i) => (
            <View key={i} style={styles.categoryCard}>
              <Image source={{ uri: c.img }} style={styles.categoryImg} />
              <Text style={styles.categoryText}>{c.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Membership */}
      <View style={styles.membership}>
        <Text style={styles.membershipTitle}>Become a Nike Member</Text>
        <Text style={styles.membershipText}>
          Sign up for free. Join the community. Get first access to the very
          best of Nike products, inspiration and community.
        </Text>
        <View style={styles.buttonRow}>
          <Link href="/signup" asChild>
            <TouchableOpacity style={styles.shopBtn}>
              <Text style={styles.shopBtnText}>Join Us</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/login" asChild>
            <TouchableOpacity style={styles.exploreBtn}>
              <Text style={styles.exploreBtnText}>Sign In</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2025 Nike, Inc. All Rights Reserved
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  // Navbar
  navbar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  logo: { width: 50, height: 20, resizeMode: "contain", marginRight: 10 },
  navText: { marginHorizontal: 6, fontSize: 14, color: "#555" },

  // Hero
  hero: {
    flexDirection: "row",
    padding: 20,
    backgroundColor: "#111",
    alignItems: "center",
  },
  heroTextBox: { flex: 1 },
  heroTitle: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  heroSubtitle: { fontSize: 16, color: "#ccc", marginVertical: 8 },
  buttonRow: { flexDirection: "row", marginTop: 12 },
  shopBtn: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginRight: 10,
  },
  shopBtnText: { fontWeight: "600", color: "#000" },
  exploreBtn: {
    borderWidth: 1,
    borderColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  exploreBtnText: { color: "#fff", fontWeight: "600" },
  heroImg: { width: 180, height: 180, borderRadius: 12, marginLeft: 10 },

  // Section
  section: { padding: 20 },
  sectionTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  // Product Card
  card: {
    width: "47%",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  cardImg: { width: "100%", height: 120, borderRadius: 8, marginBottom: 8 },
  cardTitle: { fontWeight: "600", fontSize: 14 },
  cardCategory: { fontSize: 12, color: "#666", marginVertical: 4 },
  cardPrice: { fontWeight: "bold", fontSize: 14 },

  // Category Card
  categoryCard: {
    width: "30%",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 12,
    alignItems: "center",
  },
  categoryImg: { width: "100%", height: 100, borderRadius: 12 },
  categoryText: {
    position: "absolute",
    bottom: 8,
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  // Membership
  membership: {
    padding: 20,
    backgroundColor: "#000",
    borderRadius: 12,
    margin: 20,
  },
  membershipTitle: { fontSize: 22, fontWeight: "bold", color: "#fff" },
  membershipText: { color: "#ccc", marginVertical: 10, fontSize: 14 },

  // Footer
  footer: { padding: 20, borderTopWidth: 1, borderColor: "#eee" },
  footerText: { textAlign: "center", fontSize: 12, color: "#777" },
});
