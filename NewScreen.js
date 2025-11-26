import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import styles from "./style";

export default function NewScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { item } = route.params;

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Detalhes da Notícia</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={{
            uri: item.urlToImage || "https://via.placeholder.com/400",
          }}
          style={styles.newsImage}
        />

        <View style={styles.content}>
          <Text style={styles.newsTitle}>{item.title}</Text>

          <Text style={styles.paragraph}>
            {item.description || "Nenhuma descrição fornecida."}
          </Text>

          <Text style={styles.paragraph}>
            {item.content
              ? item.content.replace(/\[\+\d+ chars]/, "")
              : "Sem conteúdo adicional disponível."}
          </Text>

          <Text
            style={styles.sourceLink}
            onPress={() => Linking.openURL(item.url)}
          >
            Abrir notícia completa
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
