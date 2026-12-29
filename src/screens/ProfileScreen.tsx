
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  Linking,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { useAuth } from '../context/AuthContext';
import { useProfileStore } from '../store/profileStore';
import PrimaryButton from '../components/PrimaryButton';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const photoUri = useProfileStore((state) => state.photoUri);
  const setPhotoUri = useProfileStore((state) => state.setPhotoUri);

  const [photoLoading, setPhotoLoading] = useState(false);

  const saveSelectedPhoto = (uri: string) => {
    setPhotoUri(uri);
  };

  const pickFromGallery = async () => {
    try {
      setPhotoLoading(true);

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'Please allow TutorHub to access your photo library.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ],
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        saveSelectedPhoto(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Unable to select a photo.');
    } finally {
      setPhotoLoading(false);
    }
  };

  const takePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Camera Permission Required',
          'Please allow TutorHub to use your camera.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ],
        );
        return;
      }

      setPhotoLoading(true);

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        saveSelectedPhoto(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Unable to take a photo.');
    } finally {
      setPhotoLoading(false);
    }
  };

  const choosePhoto = () => {
    Alert.alert('Profile Photo', 'Choose how you want to add a photo.', [
      { text: 'Choose from Gallery', onPress: pickFromGallery },
      { text: 'Take a Photo', onPress: takePhoto },
      ...(photoUri
        ? [{ text: 'Remove Photo', style: 'destructive' as const, onPress: () => setPhotoUri(null) }]
        : []),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut();
          } catch {
            Alert.alert('Logout failed', 'Please try again.');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      <View style={styles.profileCard}>
        <Pressable
          onPress={choosePhoto}
          style={styles.avatarContainer}
          disabled={photoLoading}
        >
          {photoLoading ? (
            <ActivityIndicator size="large" color="#344E41" />
          ) : photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.avatar} />
          ) : (
            <Text style={styles.avatarPlaceholder}>+</Text>
          )}
        </Pressable>

        <Text style={styles.photoHint}>Tap to change profile photo</Text>

        <Text style={styles.label}>Email Address</Text>
        <Text style={styles.email}>
          {user?.email ?? 'No email available'}
        </Text>
      </View>

      <PrimaryButton title="Log Out" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7F2',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#344E41',
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#E8EDE5',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 10,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    fontSize: 42,
    color: '#344E41',
  },
  photoHint: {
    color: '#6B756D',
    fontSize: 12,
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    color: '#6B756D',
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    fontWeight: '600',
    color: '#344E41',
  },
});
