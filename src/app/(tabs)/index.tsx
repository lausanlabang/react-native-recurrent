import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import "../../../global.css";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-5xl font-sans-extrabold">Home</Text>
      <Link
        href="/onboarding"
        className="mt-4 font-sans-bold rounded bg-primary text-white p-4"
      >
        <Text>Go to Onboarding</Text>
      </Link>
      <Link
        href="/(auth)/SignIn"
        className="mt-4 font-sans-bold rounded bg-primary text-white p-4"
      >
        <Text>Go to Sign In</Text>
      </Link>
      <Link
        href="/(auth)/SignUp"
        className="mt-4 font-sans-bold rounded bg-primary text-white p-4"
      >
        <Text>Go to Sign Up</Text>
      </Link>
    </SafeAreaView>
  );
}
