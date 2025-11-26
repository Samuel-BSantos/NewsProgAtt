import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";

export default function ListScreen() {
  const navigation = useNavigation();
  const [articles, setArticles] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(
        "https://newsapi.org/v2/everything?q=bitcoin&pageSize=5&apiKey=bcc7c34f7e764121a8cc397535aec3e5"
      )
      .then((response) => {
        setArticles(response.data.articles);
      })
      .catch(() => console.warn("Erro ao carregar notícias"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color="#3b6be8" />
        <Text style={styles.loadingText}>Carregando notícias...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Últimas Notícias</Text>

      <FlatList
        data={articles}
        keyExtractor={(item, index) => String(index)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Article", { item })}
          >
            <Image
              source={{
                uri: item.urlToImage || "https://via.placeholder.com/200",
              }}
              style={styles.cardImage}
            />

            <View style={styles.cardContent}>
              <Text numberOfLines={2} style={styles.cardTitle}>
                {item.title}
              </Text>
              <Text numberOfLines={1} style={styles.cardSource}>
                {item.source?.name || "Fonte desconhecida"}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
