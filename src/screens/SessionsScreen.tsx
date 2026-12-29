
import React, { useCallback, useMemo } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Pressable,
  Keyboard,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { Category, TutorSession } from '../types/tutoring';
import type { RootStackParamList } from '../navigation/types';

import { useSessions } from '../hooks/useSessions';
import { useFilterStore } from '../store/filterStore';

import { filterSessions } from '../utils/filterSessions';

import FilterChip from '../components/FilterChip';
import SessionCard from '../components/SessionCard';
import StatusView from '../components/StatusView';

const categories: (Category | 'All')[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SessionsScreen() {
  const navigation = useNavigation<NavigationProp>();

  const {
    sessions,
    searchQuery,
    selectedCategory,
    loading,
    error,
    refreshing,
    refreshSessions,
    fetchSessions,
  } = useSessions();

  const setSearchQuery = useFilterStore(
    (state) => state.setSearchQuery
  );

  const setSelectedCategory = useFilterStore(
    (state) => state.setSelectedCategory
  );

  // Memoize filtered sessions to avoid unnecessary filtering.
  const filteredSessions = useMemo(
    () => filterSessions(sessions, searchQuery, selectedCategory),
    [sessions, searchQuery, selectedCategory]
  );

  // Memoize the displayed session count.
  const sessionCount = useMemo(
    () => filteredSessions.length,
    [filteredSessions]
  );

  // Navigate to session details.
  const handleSessionPress = useCallback(
    (sessionId: number) => {
      Keyboard.dismiss();

      navigation.navigate('SessionDetails', {
        sessionId,
      });
    },
    [navigation]
  );

  // Clear search and category filters.
  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    Keyboard.dismiss();
  }, [setSearchQuery, setSelectedCategory]);

  // Clear only the search input.
  const handleClearSearchInput = useCallback(() => {
    setSearchQuery('');
  }, [setSearchQuery]);

  // Retry loading sessions from Supabase.
  const handleRetry = useCallback(() => {
    fetchSessions();
  }, [fetchSessions]);

  // Render an individual session card.
  const renderSessionItem = useCallback(
    ({ item }: { item: TutorSession }) => (
      <SessionCard
        session={item}
        booked={false}
        onPress={() => handleSessionPress(item.id)}
      />
    ),
    [handleSessionPress]
  );

  // Display loading, error, or empty results.
  const renderEmptyState = useCallback(() => {
    if (loading) {
      return (
        <View style={styles.statusContainer}>
          <StatusView
            type="loading"
            message="Loading tutoring sessions..."
          />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.statusContainer}>
          <Ionicons
            name="cloud-offline-outline"
            size={48}
            color="#A5B39F"
          />

          <Text style={styles.emptyTitle}>
            Unable to Load Sessions
          </Text>

          <Text style={styles.emptyMessage}>
            {error}
          </Text>

          <Pressable
            style={styles.clearButton}
            onPress={handleRetry}
          >
            <Ionicons
              name="refresh-outline"
              size={17}
              color="#FFFFFF"
            />

            <Text style={styles.clearButtonText}>
              Try Again
            </Text>
          </Pressable>
        </View>
      );
    }

    return (
      <View style={styles.statusContainer}>
        <Ionicons
          name="search-outline"
          size={48}
          color="#A5B39F"
        />

        <Text style={styles.emptyTitle}>
          No Sessions Found
        </Text>

        <Text style={styles.emptyMessage}>
          No sessions match your search.
        </Text>

        <Pressable
          style={styles.clearButton}
          onPress={handleClearSearch}
        >
          <Text style={styles.clearButtonText}>
            Clear Filters
          </Text>
        </Pressable>
      </View>
    );
  }, [loading, error, handleRetry, handleClearSearch]);

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'left', 'right']}
    >
      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderSessionItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"

        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshSessions}
            tintColor="#789477"
            colors={['#789477']}
          />
        }

        ListHeaderComponent={
          <View>
            {/* HEADER */}
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.greeting}>
                  HELLO, STUDENT!
                </Text>

                <Text style={styles.title}>
                  Find Your Tutor
                </Text>

                <Text style={styles.subtitle}>
                  Discover learning sessions that match your goals.
                </Text>
              </View>

              <View style={styles.headerIcon}>
                <Ionicons
                  name="school-outline"
                  size={27}
                  color="#FFFFFF"
                />
              </View>
            </View>

            {/* SEARCH */}
            <View style={styles.searchContainer}>
              <Ionicons
                name="search-outline"
                size={21}
                color="#789477"
              />

              <TextInput
                style={styles.searchInput}
                placeholder="Search subjects or tutors..."
                placeholderTextColor="#A0A99D"
                value={searchQuery}
                onChangeText={setSearchQuery}
                returnKeyType="search"
                accessibilityLabel="Search tutoring sessions"
              />

              {searchQuery.length > 0 && (
                <Pressable
                  onPress={handleClearSearchInput}
                  hitSlop={10}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                >
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color="#789477"
                  />
                </Pressable>
              )}
            </View>

            {/* CATEGORIES */}
            <View style={styles.categorySection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  Explore Categories
                </Text>
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryList}
              >
                {categories.map((category) => (
                  <FilterChip
                    key={category}
                    label={category}
                    selected={selectedCategory === category}
                    onPress={() => setSelectedCategory(category)}
                  />
                ))}
              </ScrollView>
            </View>

            {/* SESSION HEADER */}
            <View style={styles.sessionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Available Sessions
                </Text>

                <Text style={styles.sessionSubtitle}>
                  Find the right session for you.
                </Text>
              </View>

              <View style={styles.countBadge}>
                <Text style={styles.countText}>
                  {sessionCount}
                </Text>
              </View>
            </View>

            {/* REFRESH ERROR NOTICE */}
            {!!error && filteredSessions.length > 0 && (
              <View style={styles.errorBanner}>
                <Ionicons
                  name="alert-circle-outline"
                  size={18}
                  color="#A65B4B"
                />

                <Text style={styles.errorBannerText}>
                  Could not refresh sessions. Showing previously loaded results.
                </Text>

                <Pressable onPress={handleRetry}>
                  <Text style={styles.retryText}>
                    Retry
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        }

        ListEmptyComponent={renderEmptyState}

        ListFooterComponent={
          <View style={styles.footer} />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
  },

  listContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
    flexGrow: 1,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 25,
  },

  headerText: {
    flex: 1,
    paddingRight: 12,
  },

  greeting: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#789477',
    marginBottom: 7,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#344E41',
  },

  subtitle: {
    fontSize: 13,
    color: '#7D887A',
    marginTop: 7,
    maxWidth: 260,
    lineHeight: 19,
  },

  headerIcon: {
    width: 53,
    height: 53,
    borderRadius: 17,
    backgroundColor: '#789477',
    justifyContent: 'center',
    alignItems: 'center',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1E8DD',
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 53,
    marginBottom: 27,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#344E41',
  },

  categorySection: {
    marginBottom: 28,
  },

  sectionHeader: {
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#344E41',
  },

  categoryList: {
    paddingRight: 10,
  },

  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sessionSubtitle: {
    fontSize: 12,
    color: '#899387',
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: '#E5EDE1',
    minWidth: 37,
    height: 37,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  countText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#526B52',
  },

  statusContainer: {
    flexGrow: 1,
    minHeight: 250,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#344E41',
    marginTop: 15,
    textAlign: 'center',
  },

  emptyMessage: {
    fontSize: 13,
    color: '#899387',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },

  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#789477',
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 18,
  },

  clearButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },

  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9EDEA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    gap: 8,
  },

  errorBannerText: {
    flex: 1,
    color: '#89584F',
    fontSize: 11,
    lineHeight: 16,
  },

  retryText: {
    color: '#89584F',
    fontSize: 12,
    fontWeight: '700',
  },

  footer: {
    height: 25,
  },
});
