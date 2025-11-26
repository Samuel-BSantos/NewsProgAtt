import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFEFF4",
    paddingHorizontal: 15,
    paddingTop: 10,
  },

  /* ---------- HEADER ---------- */
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    marginBottom: 10,
    elevation: 3,
  },

  backButton: {
    marginLeft: 10,
    padding: 6,
    borderRadius: 10,
    backgroundColor: "#F1F1F1",
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    marginRight: 40,
    color: "#222",
  },

  /* ---------- LISTA ---------- */
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    borderRadius: 14,
    padding: 12,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  cardImage: {
    width: 95,
    height: 75,
    borderRadius: 12,
  },

  cardContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },

  cardTitle: {
    fontSize: 16.5,
    fontWeight: "700",
    color: "#333",
  },

  /* ---------- PÁGINA DA NOTÍCIA ---------- */
  newsImage: {
    width: "100%",
    height: 240,
    borderRadius: 14,
    marginBottom: 10,
  },

  content: {
    padding: 15,
    backgroundColor: "#FFFFFF",
    marginTop: 10,
    borderRadius: 14,
    elevation: 4,
  },

  newsTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
    marginBottom: 10,
  },

  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
    marginBottom: 15,
  },

  sourceLink: {
    marginTop: 10,
    fontSize: 17,
    fontWeight: "700",
    color: "#2b6be6",
  },
});
