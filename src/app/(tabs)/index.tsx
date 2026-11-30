import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import "../../../global.css";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/onboarding"
        className="mt-4 rounded bg-primary text-white p-4"
      >
        <Text>Go to Onboarding</Text>
      </Link>
      <Link
        href="/(auth)/SignIn"
        className="mt-4 rounded bg-primary text-white p-4"
      >
        <Text>Go to Sign In</Text>
      </Link>
      <Link
        href="/(auth)/SignUp"
        className="mt-4 rounded bg-primary text-white p-4"
      >
        <Text>Go to Sign Up</Text>
      </Link>
      <Link href="/subscriptions/spotify">
        <Text>Go to Spotify Subscription</Text>
      </Link>
      <Link
        href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
      >
        <Text>Go to Claude Subscription</Text>
      </Link>
    </SafeAreaView>
  );
}
