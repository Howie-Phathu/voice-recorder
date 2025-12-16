import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { deleteAudioFile } from '../utils/storage';

export default function VoiceNoteItem({ note, onDelete, playbackSpeed = 1.0 }) {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackStatus, setPlaybackStatus] = useState(null);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  const formatDuration = (milliseconds) => {
    if (!milliseconds) return '0:00';
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = async () => {
    try {
      if (sound && isPlaying) {
        // Pause
        await sound.pauseAsync();
        setIsPlaying(false);
      } else if (sound && !isPlaying) {
        // Resume
        await sound.setRateAsync(playbackSpeed, true);
        await sound.playAsync();
        setIsPlaying(true);
      } else {
        // Start playing
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: note.uri },
          { shouldPlay: true, rate: playbackSpeed }
        );
        
        newSound.setOnPlaybackStatusUpdate((status) => {
          setPlaybackStatus(status);
          if (status.didJustFinish) {
            setIsPlaying(false);
            setPlaybackStatus(null);
          }
        });

        setSound(newSound);
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      Alert.alert('Error', 'Failed to play audio recording');
    }
  };

  const handleStop = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setIsPlaying(false);
      setPlaybackStatus(null);
    }
  };

  const handleDelete = async () => {
    // Stop playback if playing
    if (sound) {
      await handleStop();
    }
    // Delete audio file
    await deleteAudioFile(note.uri);
    // Call parent delete handler
    onDelete();
  };

  const currentPosition = playbackStatus?.positionMillis || 0;
  const duration = playbackStatus?.durationMillis || note.duration || 0;
  const progress = duration > 0 ? currentPosition / duration : 0;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title} numberOfLines={1}>
              {note.title || 'Untitled Recording'}
            </Text>
            <Text style={styles.dateTime}>
              {note.date} • {note.time}
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        {playbackStatus && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            </View>
            <Text style={styles.duration}>
              {formatDuration(currentPosition)} / {formatDuration(duration)}
            </Text>
          </View>
        )}

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.playButton}
            onPress={handlePlayPause}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={24}
              color="#007AFF"
            />
            <Text style={styles.playButtonText}>
              {isPlaying ? 'Pause' : 'Play'}
            </Text>
          </TouchableOpacity>

          {isPlaying && (
            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleStop}
              activeOpacity={0.7}
            >
              <Ionicons name="stop" size={20} color="#666" />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={22} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  content: {
    flex: 1,
  },
  header: {
    marginBottom: 10,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  dateTime: {
    fontSize: 13,
    color: '#666',
  },
  progressContainer: {
    marginVertical: 10,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    marginBottom: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 2,
  },
  duration: {
    fontSize: 11,
    color: '#999',
    textAlign: 'right',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 15,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  playButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  stopButton: {
    padding: 8,
  },
  deleteButton: {
    marginLeft: 'auto',
    padding: 8,
  },
});

