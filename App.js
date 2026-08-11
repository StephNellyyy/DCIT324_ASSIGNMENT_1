import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CATEGORIES = [
  { id: 'exercise', image: require('./assets/image/Exercise card .png') },
  { id: 'study', image: require('./assets/image/Study card.png') },
  { id: 'coding', image: require('./assets/image/Coding.png') },
  { id: 'reading', image: require('./assets/image/Reading.png') },
  { id: 'music', image: require('./assets/image/Music.png') },
  { id: 'work', image: require('./assets/image/Work.png') },
  { id: 'personal', image: require('./assets/image/Personal.png') },
];

const TASKS = [
  { id: 'mobile-dev', title: 'Mobile App Development' },
  { id: 'web-dev', title: 'Web Development' },
  { id: 'push-ups', title: 'Push Ups' },
  { id: 'ui-ux', title: 'UI/UX Design Project' },
  { id: 'reading-sprint', title: 'Reading Sprint' },
  { id: 'morning-meditation', title: 'Morning Meditation' },
  { id: 'recipe-planning', title: 'Recipe Planning' },
  { id: 'guitar-practice', title: 'Guitar Practice' },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3EAE1" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Devs</Text>
            <Text style={styles.subGreeting}>14 tasks today</Text>
          </View>
          <Image
            source={require('./assets/Profile Image.png')}
            style={styles.avatar}
          />
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#8A8A8E" />
            <TextInput
              placeholder="Search"
              placeholderTextColor="#8A8A8E"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Categories</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryCard} activeOpacity={0.85}>
              <Image source={cat.image} style={styles.categoryImage} resizeMode="contain" />
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Ongoing Task</Text>
        </View>

        <View style={styles.taskList}>
          {TASKS.map((task) => (
            <TouchableOpacity key={task.id} style={styles.taskCard} activeOpacity={0.85}>
              <Text style={styles.taskTitle}>{task.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const CARD_BG = '#FBF7F2';
const SCREEN_BG = '#F3EAE1';
const ACCENT = '#FF5B37';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: SCREEN_BG,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    color: '#1A1A1A',
    fontSize: 24,
    fontWeight: '700',
  },
  subGreeting: {
    color: '#8A8A8E',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: CARD_BG,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 46,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  filterButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: ACCENT,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  sectionHeaderRow: {
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#1A1A1A',
    fontSize: 17,
    fontWeight: '700',
  },
  categoryScroll: {
    paddingRight: 12,
    marginBottom: 28,
  },
  categoryCard: {
    width: 140,
    height: 200,
    borderRadius: 18,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: CARD_BG,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  taskList: {
    gap: 12,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  taskTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
});