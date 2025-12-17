import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Image
      style={styles.image}
      source={require("../assets/images/book.jpg")}
      />
      <Text style={styles.title}>وخير جليس بالأنام كتاب</Text>
      <Text style={styles.description}>كتب مجانية واشتراكات شهرية</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    fontSize: 70,
    color: "#808080", 
    // رمادي
  },
  description: {
    textAlign: "center",
    fontSize: 50,
    color: "#000000",
    // أسود
  },
  image: {
    width: 300,
    height: 300,
  }
});