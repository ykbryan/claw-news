import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Article = {
  id: number;
  category: string;
  title: string;
  summary: string;
  time: string;
};

const articles: Article[] = [
  {
    id: 1,
    category: 'Top Story',
    title: 'AI copilots move from experiments to daily enterprise workflows',
    summary:
      'Teams across support, finance, and engineering are embedding copilots into repeatable processes to reduce response time and manual effort.',
    time: '2m ago',
  },
  {
    id: 2,
    category: 'Markets',
    title: 'Southeast Asia startups focus on profitability and practical AI adoption',
    summary:
      'Founders are prioritizing sustainable growth, clearer unit economics, and AI features with immediate customer value.',
    time: '18m ago',
  },
  {
    id: 3,
    category: 'Technology',
    title: 'Robotics pilots expand in logistics hubs across the region',
    summary:
      'Warehouse operators are testing vision-guided robots to improve picking accuracy and shorten training cycles.',
    time: '43m ago',
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.kicker}>CLAW NEWS</Text>
        <Text style={styles.headline}>Daily Briefing</Text>
        <Text style={styles.subheadline}>
          A simple mock news app built with Expo on develop-ubuntu.
        </Text>

        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>Featured</Text>
          <Text style={styles.heroTitle}>
            Leaders are shifting from AI curiosity to AI-first operating models
          </Text>
          <Text style={styles.heroSummary}>
            The conversation is no longer whether AI matters, but how quickly
            teams can deploy it into real workflows that compound value.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Latest Stories</Text>
        {articles.map((article) => (
          <View key={article.id} style={styles.articleCard}>
            <View style={styles.row}>
              <Text style={styles.category}>{article.category}</Text>
              <Text style={styles.time}>{article.time}</Text>
            </View>
            <Text style={styles.articleTitle}>{article.title}</Text>
            <Text style={styles.articleSummary}>{article.summary}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#07111f',
  },
  container: {
    padding: 20,
    paddingBottom: 32,
  },
  kicker: {
    color: '#7dd3fc',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
  },
  headline: {
    color: '#f8fafc',
    fontSize: 32,
    fontWeight: '800',
  },
  subheadline: {
    color: '#cbd5e1',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 20,
  },
  heroCard: {
    backgroundColor: '#0f172a',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 24,
  },
  heroLabel: {
    color: '#38bdf8',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
  },
  heroTitle: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
    marginBottom: 10,
  },
  heroSummary: {
    color: '#cbd5e1',
    fontSize: 15,
    lineHeight: 22,
  },
  sectionTitle: {
    color: '#e2e8f0',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  articleCard: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  category: {
    color: '#67e8f9',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  time: {
    color: '#94a3b8',
    fontSize: 12,
  },
  articleTitle: {
    color: '#f9fafb',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
    marginBottom: 8,
  },
  articleSummary: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 20,
  },
});
