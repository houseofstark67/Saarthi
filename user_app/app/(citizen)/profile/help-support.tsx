import { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { helpSupportStyles as styles } from "../../../styles/pages/help-support";

export default function HelpSupport() {
  const insets = useSafeAreaInsets();

  const faqs = [
    { q: "How do I reset my password?", a: "Go to profile > settings > reset password." },
    { q: "What to do in case of SOS?", a: "Use the SOS quick action to alert authorities immediately." },
    { q: "How is traffic data collected?", a: "We aggregate anonymized user data and official sources." },
  ];

  const [query, setQuery] = useState("");

  const openQueries = [
    { id: 1, text: "App crashing on report incident page", status: "In Progress" },
    { id: 2, text: "Need option to save frequent routes", status: "Resolved" },
  ];

  const handleSubmitQuery = () => {
    setQuery("");
    alert("Your query has been submitted. Support will reach out soon.");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 20 + insets.bottom }}
      showsVerticalScrollIndicator={false}
    >
      {/* FAQs */}
      <Text style={styles.sectionTitle}>FAQs</Text>
      {faqs.map((faq, i) => (
        <View key={i} style={styles.faqCard}>
          <Text style={styles.faqQuestion}>{faq.q}</Text>
          <Text style={styles.faqAnswer}>{faq.a}</Text>
        </View>
      ))}

      {/* Contact Support */}
      <Text style={styles.sectionTitle}>Contact Support</Text>
      <TouchableOpacity style={styles.emailBtn}>
        <Text style={styles.emailBtnText}>Email Support</Text>
      </TouchableOpacity>

      {/* Raise a Query */}
      <Text style={styles.sectionTitle}>Raise a Query</Text>
      <TextInput
        placeholder="Describe your issue..."
        value={query}
        onChangeText={setQuery}
        style={styles.queryInput}
        multiline
      />
      <TouchableOpacity onPress={handleSubmitQuery} style={styles.submitBtn}>
        <Text style={styles.submitBtnText}>Submit Query</Text>
      </TouchableOpacity>

      {/* Open Queries */}
      <Text style={styles.sectionTitle}>Open Queries / Status</Text>
      {openQueries.map((q) => (
        <View key={q.id} style={styles.queryCard}>
          <Text style={styles.queryText}>{q.text}</Text>
          <Text
            style={[
              styles.queryStatus,
              q.status === "Resolved" ? styles.statusResolved : styles.statusInProgress,
            ]}
          >
            Status: {q.status}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}
