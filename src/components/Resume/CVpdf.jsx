import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 12 },
  title: { fontSize: 20, marginBottom: 10 },
});

export function CVPdf({ resume }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View>
          <Text style={styles.title}>{resume.personalInfo.firstName}</Text>{" "}
          <Text>{resume.personalInfo.name}</Text>
        </View>
      </Page>
    </Document>
  );
}
