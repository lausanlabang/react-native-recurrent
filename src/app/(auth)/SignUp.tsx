import { Link } from "expo-router";
import { Text, View } from "react-native";

const SingUp = () => {
  return (
    <View>
      <Text>SingUp</Text>
      <Link href="/(auth)/SingUp">Sign In</Link>
    </View>
  );
};

export default SingUp;
