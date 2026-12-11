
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

export default function ChatsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const role = params.role === 'landlord' ? 'landlord' : 'tenant';

  const { chats } = useChats();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredChats = useMemo(() => {
    return chats.filter((chat) => {
      const matchesSearch = (chat.name || '')
        .toLowerCase()
        .includes(search.toLowerCase());

      const isUnread = Boolean(chat.unreadFor?.[role]);

      const matchesFilter =
        filter === 'All' ||
        (filter === 'Unread' && isUnread) ||
        (filter === 'Groups' && chat.group);

      return matchesSearch && matchesFilter;
    });
  }, [chats, search, filter, role]);

  const renderChat = ({ item }) => {
    const isUnread = Boolean(item.unreadFor?.[role]);

    const latestMessage =
      item.messages?.length > 0
        ? item.messages[item.messages.length - 1]
        : null;

    const preview = latestMessage?.text || item.lastMessage || 'Start a conversation';

    return (
      <TouchableOpacity
        style={styles.chatItem}
        activeOpacity={0.7}
        onPress={() =>
          router.push({
            pathname: '/chat-room',
            params: {
              id: item.id,
              role,
            },
          })
        }
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.avatar || '?'}</Text>
        </View>

        <View style={styles.chatInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.time}>{item.time || ''}</Text>
          </View>

          <View style={styles.messageRow}>
            <Text
              style={[
                styles.lastMessage,
                isUnread && styles.unreadMessage,
              ]}
              numberOfLines={1}
            >
              {preview}
            </Text>

            {isUnread && <View style={styles.unreadDot} />}
          </View>

          {item.group && (
            <Text style={styles.groupLabel}>Group conversation</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.heading}>Chats</Text>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={() =>
              router.push({
                pathname: '/notifications',
                params: { role },
              })
            }
        >
          <Ionicons
            name="notifications-outline"
            size={24}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={21} color="#777777" />

        <TextInput
          style={styles.searchInput}
          placeholder="Search conversations"
          placeholderTextColor="#999999"
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={20} color="#999999" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.filters}>
        {['All', 'Unread', 'Groups'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterButton,
              filter === item && styles.activeFilter,
            ]}
            onPress={() => setFilter(item)}
          >
            <Text
              style={[
                styles.filterText,
                filter === item && styles.activeFilterText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        renderItem={renderChat}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="chatbubbles-outline"
              size={45}
              color="#A0A8B3"
            />
            <Text style={styles.emptyTitle}>No conversations found</Text>
            <Text style={styles.emptyText}>
              Try another search or filter.
            </Text>
          </View>
        }
      />

      <BottomNavigation role={role} active="chat" />
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8FA' },
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 17,
    paddingTop: 18,
    paddingBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#EEF3FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBox: {
    marginHorizontal: 17,
    height: 48,
    borderRadius: 25,
    backgroundColor: '#F0F1F3',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#222222',
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 17,
    gap: 10,
    marginTop: 18,
    marginBottom: 8,
  },
  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: '#F0F1F3',
  },
  activeFilter: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    color: '#555555',
    fontSize: 14,
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 17,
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
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  chatInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
  },
  time: {
    fontSize: 12,
    color: '#888888',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  lastMessage: {
    color: '#777777',
    fontSize: 14,
    flex: 1,
  },
  unreadMessage: {
    color: '#222222',
    fontWeight: '600',
  },
  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
    marginLeft: 8,
  },
  groupLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 4,
  },
  empty: {
    alignItems: 'center',
    marginTop: 70,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    color: '#333333',
  },
  emptyText: {
    color: '#888888',
    marginTop: 5,
  },
});
