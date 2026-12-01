import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 44,
    backgroundColor: "#ffffff",
    fontFamily: "Helvetica",
    fontSize: 12,
    lineHeight: 1.6,
    color: "#1a1a1a",
  },

  header: {
    marginBottom: 20,
  },

  name: {
    fontSize: 24,
    marginBottom: 8,
  },

  contact: {
    fontSize: 10,
    color: "#555555",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  section: {
    marginBottom: 16,
  },

  subtitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
    paddingBottom: 4,
  },

  text: {
    fontSize: 11,
  },

  entry: {
    marginBottom: 10,
  },

  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 3,
  },

  entryTitle: {
    fontSize: 11,
    fontWeight: "bold",
  },

  entryDate: {
    fontSize: 10,
    color: "#555555",
  },

  bullet: {
    fontSize: 10,
    marginLeft: 12,
    marginBottom: 2,
  },
});

const formatMonth = (value) => {
  if (!value) return "";

  const [year, month] = value.split("-");

  return new Date(year, month - 1).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
};

export function CVDocument({ resume }) {
  const { personalInfo, education, experience } = resume;

  const { firstName, email, phone, age, address, desc } = personalInfo;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Personal Information */}
        <View style={styles.header}>
          <Text style={styles.name}>{firstName || "Your Name"}</Text>

          <View style={styles.contact}>
            {phone && <Text>{phone}</Text>}
            {email && <Text>{email}</Text>}
            {address && <Text>{address}</Text>}
            {age && <Text>{age} years old</Text>}
          </View>
        </View>

        {/* Professional Summary */}
        {desc && (
          <View style={styles.section}>
            <Text style={styles.subtitle}>Professional Summary</Text>

            <Text style={styles.text}>{desc}</Text>
          </View>
        )}

        {/* Work History */}
        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.subtitle}>Work History</Text>

            {experience.map((item) => {
              const hasDates = item.startDate || item.endDate || item.current;

              const bullets = (item.resp || "")
                .split("\n")
                .filter((line) => line.trim() !== "");

              return (
                <View style={styles.entry} key={item.id}>
                  <View style={styles.entryRow}>
                    <Text style={styles.entryTitle}>
                      {item.position}
                      {item.position && item.company && ", "}
                      {item.company}
                    </Text>

                    {hasDates && (
                      <Text style={styles.entryDate}>
                        {formatMonth(item.startDate)}
                        {item.startDate &&
                          (item.endDate || item.current) &&
                          " – "}
                        {item.current ? "Current" : formatMonth(item.endDate)}
                      </Text>
                    )}
                  </View>

                  {bullets.map((line, index) => (
                    <Text style={styles.bullet} key={index}>
                      • {line}
                    </Text>
                  ))}
                </View>
              );
            })}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.subtitle}>Education</Text>

            {education.map((item) => (
              <View style={styles.entry} key={item.id}>
                <View style={styles.entryRow}>
                  <Text style={styles.entryTitle}>{item.course}</Text>

                  <Text style={styles.entryDate}>{item.date}</Text>
                </View>

                <Text style={styles.text}>{item.school}</Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
