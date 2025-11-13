import { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function Page() {
  const [display, setDisplay] = useState("");

  function press(val: string) {
    setDisplay(display + val);
  }

  function clearDisplay() {
    setDisplay("");
  }

  function back() {
    setDisplay(display.slice(0, -1));
  }

  function equal() {
    try {
      let result = eval(display);
      setDisplay(String(result));
    } catch {
      setDisplay("Error");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>nyamoita</Text>

      <View style={styles.screenBox}>
        <Text style={styles.screen}>{display || "0"}</Text>
      </View>

      <View style={styles.pad}>
        {["C", "⌫", "%", "/"].map((b) => (
          <Button
            key={b}
            label={b}
            type="func"
            onPress={() =>
              b === "C"
                ? clearDisplay()
                : b === "⌫"
                ? back()
                : press(b)
            }
          />
        ))}

        {["7", "8", "9", "*"].map((b) => (
          <Button
            key={b}
            label={b}
            type={/\d/.test(b) ? "num" : "op"}
            onPress={() => press(b)}
          />
        ))}

        {["4", "5", "6", "-"].map((b) => (
          <Button
            key={b}
            label={b}
            type={/\d/.test(b) ? "num" : "op"}
            onPress={() => press(b)}
          />
        ))}

        {["1", "2", "3", "+"].map((b) => (
          <Button
            key={b}
            label={b}
            type={/\d/.test(b) ? "num" : "op"}
            onPress={() => press(b)}
          />
        ))}

        <Button label="0" wide onPress={() => press("0")} />
        <Button label="." onPress={() => press(".")} />
        <Button label="=" type="equal" onPress={equal} />
      </View>
    </View>
  );
}

function Button({
  label,
  type,
  wide,
  onPress,
}: {
  label: string;
  type?: string;
  wide?: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[
        styles.btn,
        wide && { flex: 2 },
        type === "op" && styles.op,
        type === "func" && styles.func,
        type === "equal" && styles.equal,
      ]}
      onPress={onPress}
    >
      <Text style={styles.btnTxt}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    paddingHorizontal: 16,
    paddingTop: 60,
  },

  title: {
    fontSize: 28,
    color: "white",
    fontWeight: "700",
    marginBottom: 25,
    textAlign: "center",
    letterSpacing: 1,
  },

  screenBox: {
    backgroundColor: "#1E293B",
    height: 110,
    borderRadius: 16,
    paddingHorizontal: 20,
    justifyContent: "center",
    marginBottom: 25,
  },

  screen: {
    color: "white",
    fontSize: 42,
    fontWeight: "500",
    textAlign: "right",
  },

  pad: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "center",
  },

  btn: {
    backgroundColor: "#334155",
    width: "22%",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
  },

  func: {
    backgroundColor: "#475569",
  },

  op: {
    backgroundColor: "#7C3AED",
  },

  equal: {
    backgroundColor: "#22C55E",
  },

  btnTxt: {
    fontSize: 22,
    color: "white",
    fontWeight: "bold",
  },
}); 