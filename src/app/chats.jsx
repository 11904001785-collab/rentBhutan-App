
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

import { useChats } from '../context/ChatContext';
import { COLORS } from '../constants/colors';
import BottomNavigation from '../components/BottomNavigation';

const FILTERS = ['All', 'Unread', 'Groups'];

export default function ChatsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const role = params.role === 'landlord' ? 'landlord' : 'tenant';

  const { chats = [], chatsLoading } = useChats();

  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const getUnreadCount = (chat) => {
    const unreadValue =
      role === 'landlord'
        ? chat.unreadForLandlord ?? chat.unread_for_landlord
        : chat.unreadForTenant ?? chat.unread_for_tenant;

    if (unreadValue !== undefined && unreadValue !== null) {
      return Number(unreadValue) || 0;
    }

    return chat.unread ? 1 : 0;
  };

  const filteredChats = useMemo(() => {
    let result = [...chats];

    if (activeFilter === 'Unread') {
      result = result.filter((chat) => getUnreadCount(chat) > 0);
    }

    if (activeFilter === 'Groups') {
      result = result.filter((chat) => chat.group === true);
    }

    const searchText = search.trim().toLowerCase();

    if (searchText) {
      result = result.filter((chat) => {
        const name = String(chat.name || '').toLowerCase();
        const lastMessage = String(
          chat.lastMessage || chat.last_message || ''
        ).toLowerCase();
        const property = String(chat.property || '').toLowerCase();

        return (
          name.includes(searchText) ||
          lastMessage.includes(searchText) ||
          property.includes(searchText)
        );
      });
    }

    return result.sort((a, b) => {
      const dateA = new Date(a.updatedAt || a.updated_at || 0).getTime();
      const dateB = new Date(b.updatedAt || b.updated_at || 0).getTime();

      return dateB - dateA;
    });
  }, [chats, activeFilter, search, role]);

  const openChat = (chat) => {
    router.push({
      pathname: '/chat-room',
      params: {
        id: String(chat.id),
        role,
      },
    });
  };

  const openNotifications = () => {
    router.push({
      pathname: '/notifications',
      params: { role },
    });
  };

  const renderChat = ({ item }) => {
    const unreadCount = getUnreadCount(item);
    const unread = unreadCount > 0;

    const name = item.name || 'Unknown contact';
    const lastMessage =
      item.lastMessage || item.last_message || 'No messages yet';

    const avatar =
      item.avatar || name.trim().charAt(0).toUpperCase() || '?';

    return (
      <TouchableOpacity
        style={styles.chatItem}
        activeOpacity={0.7}
        onPress={() => openChat(item)}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{avatar}</Text>
        </View>

        <View style={styles.chatDetails}>
          <View style={styles.chatTopRow}>
            <Text
              style={[styles.chatName, unread && styles.unreadText]}
              numberOfLines={1}
            >
              {name}
            </Text>

            <Text style={[styles.chatTime, unread && styles.unreadTime]}>
              {item.time || ''}
            </Text>
          </View>

          <View style={styles.chatBottomRow}>
            <Text style={styles.lastMessage} numberOfLines={1}>
              {lastMessage}
            </Text>

            {unread && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadBadgeText}>
                  {unreadCount > 99 ? '99+' : unreadCount}
                </Text>
              </View>
            )}
          </View>

          {item.group === true && (
            <Text style={styles.groupLabel}>Group conversation</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'right', 'left']}>
      <View style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Chats</Text>

          <TouchableOpacity
            style={styles.notificationButton}
            onPress={openNotifications}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Open notifications"
          >
            <Ionicons
              name="notifications-outline"
              size={25}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.textSecondary}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search conversations..."
            placeholderTextColor="#999999"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons
                name="close-circle"
                size={20}
                color="#999999"
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterContainer}>
          {FILTERS.map((filter) => {
            const selected = activeFilter === filter;

            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  selected && styles.selectedFilter,
                ]}
                onPress={() => setActiveFilter(filter)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.selectedFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <FlatList
          data={filteredChats}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderChat}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons
                name="chatbubbles-outline"
                size={55}
                color="#B5C2D2"
              />

              <Text style={styles.emptyTitle}>
                {chatsLoading
                  ? 'Loading conversations...'
                  : 'No conversations found'}
              </Text>

              {!chatsLoading && (
                <Text style={styles.emptySubtitle}>
                  Your conversations will appear here.
                </Text>
              )}
            </View>
          }
        />
      </View>

      <BottomNavigation role={role} active="chat" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  notificationButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F3F5',
    borderRadius: 25,
    marginHorizontal: 18,
    paddingHorizontal: 16,
    height: 48,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    gap: 10,
    marginTop: 20,
    marginBottom: 10,
  },
  filterButton: {
    paddingHorizontal: 22,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: '#F2F3F5',
  },
  selectedFilter: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    fontSize: 14,
    color: '#555555',
    fontWeight: '500',
  },
  selectedFilterText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 15,
    flexGrow: 1,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    gap: 13,
  },
  avatar: {
    width: 53,
    height: 53,
    borderRadius: 27,
    backgroundColor: '#E5EDF8',
    borderWidth: 1,
    borderColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  chatDetails: {
    flex: 1,
  },
  chatTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  chatName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  unreadText: {
    fontWeight: 'bold',
  },
  chatTime: {
    fontSize: 12,
    color: '#888888',
  },
  unreadTime: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  chatBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
    gap: 8,
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  unreadBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  groupLabel: {
    fontSize: 11,
    color: COLORS.secondary,
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 15,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 6,
    textAlign: 'center',
  },
});
