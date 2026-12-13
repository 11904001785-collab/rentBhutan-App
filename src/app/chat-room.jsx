
import React, {
  useEffect,
  useState,
  useCallback,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

import { useChats } from '../context/ChatContext';
import { COLORS } from '../constants/colors';
import BottomNavigation from '../components/BottomNavigation';

export default function ChatRoomScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const chatId = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const {
    chats,
    chatsLoading,
    chatError,
    currentUserRole,
    sendMessage,
    markAsRead,
  } = useChats();

  const chat = chats.find(
    (item) => item.id === String(chatId)
  );

  const [message, setMessage] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [sending, setSending] = useState(false);

  // Use the authenticated account role, not the route parameter.
  const role = currentUserRole;

  // Mark messages as read when the conversation is opened.
  useEffect(() => {
    if (!chat?.id || !role) return;

    markAsRead(chat.id).catch((error) => {
      console.error('Unable to mark messages as read:', error);
    });
  }, [chat?.id, role, markAsRead]);

  // Keyboard visibility.
  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios'
        ? 'keyboardWillShow'
        : 'keyboardDidShow';

    const hideEvent =
      Platform.OS === 'ios'
        ? 'keyboardWillHide'
        : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(
      showEvent,
      () => setKeyboardVisible(true)
    );

    const hideSubscription = Keyboard.addListener(
      hideEvent,
      () => setKeyboardVisible(false)
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  // Send a message using ChatContext's expected signature:
  // sendMessage(chatId, text)
  const handleSend = useCallback(async () => {
    const trimmedMessage = message.trim();

    if (!chat || !trimmedMessage || sending) return;

    try {
      setSending(true);

      await sendMessage(chat.id, trimmedMessage);

      setMessage('');
    } catch (error) {
      console.error('Message sending failed:', error);

      Alert.alert(
        'Message not sent',
        error.message || 'Unable to send your message. Please try again.'
      );
    } finally {
      setSending(false);
    }
  }, [chat, message, sending, sendMessage]);

  const renderMessage = ({ item }) => {
    const isMine = item.senderId
      ? item.senderId === chat?.tenantId &&
        role === 'tenant'
        ? true
        : item.senderId === chat?.landlordId &&
          role === 'landlord'
      : item.sender === role;

    return (
      <View
        style={[
          styles.messageRow,
          isMine
            ? styles.myMessageRow
            : styles.theirMessageRow,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isMine
              ? styles.myBubble
              : styles.theirBubble,
          ]}
        >
          <Text style={styles.messageText}>
            {item.text}
          </Text>

          <Text style={styles.messageTime}>
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  // Wait for authentication and the conversation list.
  if (!role || chatsLoading) {
    return (
      <SafeAreaView
        style={styles.safeArea}
        edges={['top', 'right', 'bottom', 'left']}
      >
        <View style={styles.loadingScreen}>
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
          />
          <Text style={styles.loadingText}>
            Loading conversation...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!chat) {
    return (
      <SafeAreaView
        style={styles.safeArea}
        edges={['top', 'right', 'bottom', 'left']}
      >
        <View style={styles.errorScreen}>
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={45}
            color={COLORS.secondary}
          />

          <Text style={styles.errorText}>
            Conversation not found.
          </Text>

          {chatError ? (
            <Text style={styles.errorDetail}>
              {chatError}
            </Text>
          ) : null}

          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backText}>
              Go back
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'right', 'left']}
    >
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        {/* HEADER */}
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

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {chat.avatar || '?'}
            </Text>
          </View>

          <View style={styles.headerInfo}>
            <Text style={styles.name}>
              {chat.name}
            </Text>

            <Text style={styles.onlineText}>
              {role === 'tenant'
                ? 'Landlord conversation'
                : 'Tenant conversation'}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => {
              // Reserved for future conversation options.
            }}
          >
            <Ionicons
              name="ellipsis-vertical"
              size={22}
              color="#555555"
            />
          </TouchableOpacity>
        </View>

        {/* PROPERTY INFORMATION */}
        <View style={styles.propertyCard}>
          <View style={styles.propertyIcon}>
            <Ionicons
              name="home-outline"
              size={27}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.propertyInfo}>
            <Text style={styles.propertyTitle}>
              {chat.property || 'Property enquiry'}
            </Text>

            <Text style={styles.propertyPrice}>
              {chat.price || 'Property details'}
            </Text>

            {chat.propertyLocation ? (
              <Text style={styles.propertyLocation}>
                {chat.propertyLocation}
              </Text>
            ) : null}

            <Text style={styles.propertyCaption}>
              Property enquiry
            </Text>
          </View>
        </View>

        {/* MESSAGE LIST */}
        <FlatList
          style={styles.messageList}
          data={chat.messages || []}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderMessage}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={styles.emptyMessages}>
              No messages yet. Start the conversation.
            </Text>
          }
        />

        {/* MESSAGE INPUT */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="#888888"
            value={message}
            onChangeText={setMessage}
            multiline
            maxLength={1000}
            editable={!sending}
          />

          <TouchableOpacity
            style={[
              styles.sendButton,
              (!message.trim() || sending) &&
                styles.sendButtonDisabled,
            ]}
            onPress={handleSend}
            activeOpacity={0.8}
            disabled={!message.trim() || sending}
          >
            {sending ? (
              <ActivityIndicator
                size="small"
                color="#FFFFFF"
              />
            ) : (
              <Ionicons
                name="send"
                size={20}
                color="#FFFFFF"
              />
            )}
          </TouchableOpacity>
        </View>

        {!keyboardVisible && (
          <BottomNavigation
            role={role}
            active="chat"
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },

  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    gap: 10,
  },

  backButton: {
    padding: 4,
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#E5EDF8',
    borderWidth: 1,
    borderColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 18,
  },

  headerInfo: {
    flex: 1,
  },

  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
  },

  onlineText: {
    color: '#888888',
    fontSize: 11,
    marginTop: 3,
  },

  headerIcon: {
    padding: 7,
  },

  propertyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 15,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#EEF3FA',
    gap: 12,
  },

  propertyIcon: {
    width: 55,
    height: 55,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  propertyInfo: {
    flex: 1,
  },

  propertyTitle: {
    color: '#222222',
    fontSize: 14,
    fontWeight: 'bold',
  },

  propertyPrice: {
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 4,
  },

  propertyLocation: {
    color: '#666666',
    fontSize: 11,
    marginTop: 3,
  },

  propertyCaption: {
    color: '#888888',
    fontSize: 11,
    marginTop: 3,
  },

  messageList: {
    flex: 1,
  },

  messagesContent: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexGrow: 1,
  },

  messageRow: {
    width: '100%',
    marginBottom: 12,
  },

  myMessageRow: {
    alignItems: 'flex-end',
  },

  theirMessageRow: {
    alignItems: 'flex-start',
  },

  messageBubble: {
    maxWidth: '82%',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 17,
  },

  myBubble: {
    backgroundColor: '#DCE9F8',
    borderBottomRightRadius: 4,
  },

  theirBubble: {
    backgroundColor: '#F0F1F3',
    borderBottomLeftRadius: 4,
  },

  messageText: {
    fontSize: 15,
    color: '#222222',
    lineHeight: 21,
  },

  messageTime: {
    color: '#888888',
    fontSize: 10,
    textAlign: 'right',
    marginTop: 5,
  },

  emptyMessages: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 25,
    fontSize: 14,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 10,
    backgroundColor: '#FFFFFF',
  },

  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 100,
    backgroundColor: '#F0F1F3',
    borderRadius: 24,
    paddingHorizontal: 17,
    paddingVertical: 10,
    fontSize: 14,
    color: '#222222',
  },

  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sendButtonDisabled: {
    opacity: 0.5,
  },

  loadingScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  loadingText: {
    color: '#666666',
    marginTop: 12,
    fontSize: 14,
  },

  errorScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
    backgroundColor: '#FFFFFF',
  },

  errorText: {
    fontSize: 17,
    color: '#333333',
    marginTop: 12,
  },

  errorDetail: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    marginTop: 8,
  },

  backText: {
    color: COLORS.primary,
    marginTop: 12,
  },
});
