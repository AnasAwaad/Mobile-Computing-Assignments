import { useState } from "react";
import {
  Text,
  View,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface Goal {
  id: string;
  text: string;
}

export default function Index() {
  // State 1: For handling text input
  const [goalText, setGoalText] = useState("");
  
  // State 2: For handling the list of goals
  const [goals, setGoals] = useState<Goal[]>([]);

  // Function for handling button click event
  const handleAddGoal = () => {
    if (goalText.trim().length === 0) {
      return; // Don't add empty goals
    }

    const newGoal: Goal = {
      id: Date.now().toString(),
      text: goalText,
    };

    setGoals((currentGoals) => [...currentGoals, newGoal]);
    setGoalText(""); // Clear input after adding
  };

  // Function to delete a goal when pressed
  const handleDeleteGoal = (id: string) => {
    setGoals((currentGoals) => currentGoals.filter((goal) => goal.id !== id));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0891B2" />
      
      {/* Header Title */}
      <View style={styles.header}>
        <Text style={styles.headerText}>To-Do List</Text>
      </View>

      {/* Input Section */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter your goal..."
          placeholderTextColor="#999"
          value={goalText}
          onChangeText={setGoalText}
          onSubmitEditing={handleAddGoal}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddGoal}>
          <Text style={styles.addButtonText}>ADD GOAL</Text>
        </TouchableOpacity>
      </View>

      {/* Goals List */}
      <View style={styles.goalsContainer}>
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.goalItem}>
              <Text style={styles.goalText}>{item.text}</Text>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDeleteGoal(item.id)}
                activeOpacity={0.7}
              >
                <MaterialIcons name="delete" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          )}
          contentContainerStyle={styles.flatListContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingTop: 50,
  },
  header: {
    backgroundColor: "#0891B2",
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  headerText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "Poppins-Bold",
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 2,
    borderBottomColor: "#0891B2",
  },
  textInput: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#0891B2",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginRight: 10,
    backgroundColor: "#FFFFFF",
    fontFamily: "Poppins-Regular",
  },
  addButton: {
    backgroundColor: "#0891B2",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
    fontFamily: "Poppins-Bold",
  },
  goalsContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  flatListContent: {
    paddingBottom: 20,
  },
  goalItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0891B2",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  goalText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    fontFamily: "Poppins-SemiBold",
    marginRight: 10,
  },
  deleteButton: {
    padding: 5,
  },
});
