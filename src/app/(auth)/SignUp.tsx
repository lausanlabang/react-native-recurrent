import { Link } from "expo-router";
import { Text, View } from "react-native";

const SingUp = () => {
  return (
    <View>
      <Text>SignUp</Text>
      <Link href="/(auth)/SignIn">Sign In</Link>
    </View>
  );
};

export default SingUp;
                  