import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { SECONDARY_COLOR, TERTIARY_COLOR } from "./constants";

interface Props {
  textButton: string;
  handleLogin: () => void;
}

export const ButtonComponent = ({ textButton }: Props) => {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>{textButton}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: TERTIARY_COLOR,
    paddingVertical: 20,
    borderRadius: 30,
  },
  buttonText: {
    color: SECONDARY_COLOR,
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
  },
});
