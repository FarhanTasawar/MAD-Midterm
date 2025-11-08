import React, { useState } from "react";
import { View, ScrollView } from "react-native";
import { Provider as PaperProvider, Card, Title, Paragraph, Button, Text } from "react-native-paper";
import axios from "axios";

export default function App() {
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [randomItem, setRandomItem] = useState<any | null>(null);

  const backendURL = "http://localhost:5000"; // Use localhost for web

  const getFullMenu = async () => {
    setLoading(true);
    setRandomItem(null);
    try {
      const res = await axios.get(`${backendURL}/api/products`);
      console.log("Full Menu Response:", res.data);
      setMenuItems(res.data);
    } catch (error) {
      console.error("Error fetching menu:", error);
    } finally {
      setLoading(false);
    }
  };

  const getRandomItem = async () => {
    setLoading(true);
    setMenuItems([]);
    try {
      const res = await axios.get(`${backendURL}/api/products/random`);
      console.log("Random Item Response:", res.data);
      setRandomItem(res.data);
    } catch (error) {
      console.error("Error fetching random item:", error);
      alert("No in-stock products available or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PaperProvider>
      <View style={{ flex: 1, backgroundColor: "#f8f9fa", padding: 20 }}>
        <Text style={{ fontSize: 26, fontWeight: "bold", textAlign: "center", marginVertical: 10 }}>
          ☕ Coffee Shop Menu
        </Text>

        <View style={{ flexDirection: "row", justifyContent: "space-around", marginVertical: 10 }}>
          <Button mode="contained" onPress={getFullMenu} disabled={loading} style={{ backgroundColor: "#6f4e37" }}>
            Full Menu
          </Button>

          <Button mode="outlined" onPress={getRandomItem} disabled={loading} textColor="#6f4e37">
            Surprise Me
          </Button>
        </View>

        <ScrollView>
          {loading && <Text style={{ textAlign: "center", marginTop: 20 }}>Loading...</Text>}

          {menuItems.map((item, index) => (
            <Card key={index} style={{ marginVertical: 8 }}>
              <Card.Content>
                <Title>{item.name}</Title>
                <Paragraph>Category: {item.category}</Paragraph>
                <Paragraph>Price: Rs. {item.price}</Paragraph>
                <Paragraph>In Stock: {item.inStock ? "Yes" : "No"}</Paragraph>
              </Card.Content>
            </Card>
          ))}

          {randomItem && (
            <Card style={{ marginVertical: 20 }}>
              <Card.Content>
                <Title>{randomItem.name}</Title>
                <Paragraph>Category: {randomItem.category}</Paragraph>
                <Paragraph>Price: Rs. {randomItem.price}</Paragraph>
                <Paragraph>In Stock: {randomItem.inStock ? "Yes" : "No"}</Paragraph>
              </Card.Content>
            </Card>
          )}
        </ScrollView>
      </View>
    </PaperProvider>
  );
}
