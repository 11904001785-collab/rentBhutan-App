
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useNotifications } from '../context/NotificationsContext';
import { useProfile } from '../context/ProfileContext';
import { COLORS } from '../constants/colors';
import BottomNavigation from '../components/BottomNavigation';

export default function NotificationsScreen() {
  const router = useRouter();
  const { profile } = useProfile();
  const role = profile?.role === 'landlord' ? 'landlord' : 'tenant';
  const {
    notifications,
    selectedIds,
    toggleSelection,
    selectAll,
    deleteSelected,
    markAllAsRead,
    markAsRead,
  } = useNotifications();

  const allSelected =
    notifications.length > 0 &&
    selectedIds.length === notifications.length;

  const today = notifications.filter(
    (item) => item.group === 'Today'
  );

  const yesterday = notifications.filter(
    (item) => item.group === 'Yesterday'
  );

  const renderNotification = ({ item }) => {
    const selected = selectedIds.includes(item.id);

    return (
      <TouchableOpacity
        style={[
          styles.notificationCard,
          !item.read && styles.unreadCard,
          selected && styles.selectedCard,
        ]}
        activeOpacity={0.75}
        onPress={() => {
          toggleSelection(item.id);
          markAsRead(item.id);
        }}
      >
        <View style={styles.notificationIcon}>
          <Ionicons
            name="person-outline"
            size={25}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.notificationContent}>
          <Text style={styles.notificationTitle}>{item.title}</Text>

          <View style={styles.notificationFooter}>
            <Text style={styles.notificationTime}>{item.time}</Text>

            {!item.read && <View style={styles.unreadDot} />}
          </View>
        </View>

        <View style={styles.selectionIcon}>
          <Ionicons
            name={selected ? 'checkbox' : 'square-outline'}
            size={21}
            color={selected ? COLORS.primary : '#A0A0A0'}
          />
        </View>
      </TouchableOpacity>
    );
  };

  const renderSection = (title, data) => {
    if (data.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderNotification}
          scrollEnabled={false}
        />
      </View>
    );
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <View style={styles.screen}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={COLORS.primary}
            />
          </TouchableOpacity>

          <Ionicons
            name="notifications-outline"
            size={25}
            color={COLORS.primary}
          />

          <Text style={styles.heading}>Notification</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={selectAll}
            disabled={notifications.length === 0}
          >
            <Ionicons
              name={allSelected ? 'checkbox' : 'checkmark-circle'}
              size={22}
              color="#269B58"
            />
            <Text style={styles.selectText}>
              {allSelected ? 'Deselect All' : 'Select All'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={deleteSelected}
            disabled={selectedIds.length === 0}
          >
            <Ionicons
              name="trash-outline"
              size={22}
              color={selectedIds.length ? '#C62828' : '#AAAAAA'}
            />
            <Text
              style={[
                styles.deleteText,
                selectedIds.length === 0 && styles.disabledText,
              ]}
            >
              Delete
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={[{ id: 'sections' }]}
          keyExtractor={(item) => item.id}
          renderItem={() => (
            <View style={styles.listContent}>
              {renderSection('Today', today)}
              {renderSection('Yesterday', yesterday)}
            </View>
          )}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={null}
          ListHeaderComponent={
            notifications.length === 0 ? (
              <View style={styles.empty}>
                <Ionicons
                  name="notifications-off-outline"
                  size={48}
                  color="#A0A8B3"
                />
                <Text style={styles.emptyTitle}>No notifications</Text>
                <Text style={styles.emptyText}>
                  You are all caught up.
                </Text>
              </View>
            ) : null
          }
        />

        <TouchableOpacity
          style={styles.markReadButton}
          onPress={markAllAsRead}
          disabled={notifications.every((item) => item.read)}
        >
          <Text style={styles.markReadText}>Mark all as read</Text>
        </TouchableOpacity>

        <BottomNavigation role={role} active="" />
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingTop: 15,
    paddingBottom: 18,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  heading: {
    fontSize: 23,
    color: COLORS.primary,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
    paddingVertical: 13,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  selectText: {
    color: '#269B58',
    fontSize: 15,
    fontWeight: '600',
  },
  deleteText: {
    color: '#C62828',
    fontSize: 15,
    fontWeight: '600',
  },
  disabledText: {
    color: '#AAAAAA',
  },
  listContent: {
    paddingHorizontal: 17,
    paddingBottom: 10,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#222222',
    marginBottom: 10,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 14,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  unreadCard: {
    backgroundColor: '#F7FAFE',
    borderColor: COLORS.secondary,
  },
  selectedCard: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  notificationIcon: {
    width: 43,
    height: 43,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    color: '#222222',
    fontSize: 14,
    lineHeight: 20,
  },
  notificationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 7,
    gap: 8,
  },
  notificationTime: {
    color: '#777777',
    fontSize: 12,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  selectionIcon: {
    paddingLeft: 2,
  },
  markReadButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 17,
    paddingVertical: 15,
  },
  markReadText: {
    color: '#555555',
    fontSize: 15,
    fontWeight: '500',
  },
  empty: {
    alignItems: 'center',
    marginTop: 85,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333333',
    marginTop: 12,
  },
  emptyText: {
    color: '#888888',
    marginTop: 5,
  },
});
