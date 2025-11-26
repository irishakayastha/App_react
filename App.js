import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet
} from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>

      <Image
        source={{
          uri: "https://static.vecteezy.com/system/resources/thumbnails/050/703/026/small/speech-bubble-for-comic-text-quiz-cartoon-comic-sign-effects-explosion-png.png",
        }}
        style={styles.logo}
      />

      <Text style={styles.mainHeading}>QuizVerse</Text>
      <Text style={styles.subText}>Play now and Level up</Text>

      <TouchableOpacity style={styles.playButton}>
        <Text style={styles.playText}>Play Now</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.aboutButton}>
        <Text style={styles.aboutText}>About</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "darkblue",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 30,
  },

  mainHeading: {
    fontSize: 34,
    fontWeight: "800",
    color: "black",
    marginBottom: 4,
  },

  subText: {
    color: "gold",
    fontSize: 16,
    marginBottom: 45,
  },

  playButton: {
    backgroundColor: "gold",
    paddingVertical: 14,
    width: "80%",
    alignItems: "center",
    borderRadius: 30,
    marginBottom: 20,
  },

  playText: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
  },

  aboutButton: {
    borderColor: "gold",
    borderWidth: 2,
    width: "80%",
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: "center",
  },

  aboutText: {
    color: "green",
    fontSize: 16,
    fontWeight: "bold",
  },
});
  