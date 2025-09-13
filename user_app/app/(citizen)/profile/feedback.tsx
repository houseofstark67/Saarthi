import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { feedbackStyles as styles } from "../../../styles/pages/feedback";
import { BRAND_COLORS } from "../../../styles/colors";

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    Alert.alert("Thank you!", "We’ve received your feedback 💙");
    setRating(0);
    setComment("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rate your experience</Text>

      {/* Star rating as colored circles */}
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity
            key={star}
            onPress={() => setRating(star)}
            style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: star <= rating ? BRAND_COLORS.accent : "#e5e7eb",
              marginRight: 8,
            }}
          />
        ))}
      </View>

      <TextInput
        placeholder="Write your feedback..."
        value={comment}
        onChangeText={setComment}
        style={styles.input}
        multiline
      />

      <TouchableOpacity onPress={handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>Submit Feedback</Text>
      </TouchableOpacity>
    </View>
  );
}
