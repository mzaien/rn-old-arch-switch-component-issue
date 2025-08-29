import { Image } from "expo-image";
import { Platform, StyleSheet, Switch, SwitchBase } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useState } from "react";

export default function HomeScreen() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isEnabled_two, setIsEnabled_two] = useState(false);
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Not working!</ThemedText>
        {/*<HelloWave />*/}
        <Switch value={isEnabled} onValueChange={setIsEnabled} />
      </ThemedView>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">working!</ThemedText>
        {/*<HelloWave />*/}
        <Switch
          value={isEnabled_two}
          onValueChange={setIsEnabled_two}
          style={{
            aspectRatio: 2,
            width: 40,
          }}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
