// App.js
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
  Linking,
  Alert,
  ScrollView
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import catImage from './assets/cat.jpg';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  
  const fadeAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true
        })
      ])
    ).start();
  }, [fadeAnim]);

  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 5;

  useEffect(() => {
    fetch('https://randomuser.me/api/?results=15')
      .then(res => res.json())
      .then(data => {
        const formatted = data.results.map(u => ({
          id: u.login.uuid,
          name: `${u.name.first} ${u.name.last}`,
          email: u.email,
          message: 'Hello from ' + u.name.first,
          image: u.picture.medium
        }));
        setUsers(formatted);
      })
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  const totalPages = Math.ceil(users.length / perPage);
  const currentData = users.slice((page - 1) * perPage, page * perPage);

  // Function to navigate to webpage screen
  const openWebpage = () => {
    navigation.navigate('WebView');
  };

  return (
    <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
      
        <Animated.Image
          source={catImage} 
          style={[styles.catImage, { opacity: fadeAnim }]}
        />

        {/* Webpage View Button */}
        <TouchableOpacity style={styles.webButton} onPress={openWebpage}>
          <Text style={styles.webButtonText}>🌐 Open Webpage</Text>
        </TouchableOpacity>

        
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Message"
          value={message}
          onChangeText={setMessage}
        />
        <View style={styles.submitButtonContainer}>
          <Button title="Submit" onPress={() => Alert.alert('Success', 'Form Submitted!')} />
        </View>

        
        <Text style={styles.sectionTitle}>Users</Text>
        <FlatList
          data={currentData}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.avatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.email}>{item.email}</Text>
                <Text style={styles.userMessage}>{item.message}</Text>
              </View>
            </View>
          )}
          scrollEnabled={false} // Disable FlatList scrolling since we're using ScrollView
        />

        
        {totalPages > 0 && (
          <View style={styles.pagination}>
            <TouchableOpacity
              disabled={page === 1}
              onPress={() => setPage(p => p - 1)}
              style={[styles.pageButton, page === 1 && styles.disabledButton]}
            >
              <Text style={styles.pageText}>Previous</Text>
            </TouchableOpacity>
            <Text style={styles.pageIndicator}>
              Page {page} of {totalPages}
            </Text>
            <TouchableOpacity
              disabled={page === totalPages}
              onPress={() => setPage(p => p + 1)}
              style={[styles.pageButton, page === totalPages && styles.disabledButton]}
            >
              <Text style={styles.pageText}>Next</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

// WebView Screen Component
function WebViewScreen({ navigation }) {
  const [url, setUrl] = useState('https://www.google.com');

  const openExternalBrowser = async () => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Error', `Cannot open URL: ${url}`);
    }
  };

  return (
    <View style={styles.webViewContainer}>
      <View style={styles.urlInputContainer}>
        <TextInput
          style={styles.urlInput}
          placeholder="Enter URL"
          value={url}
          onChangeText={setUrl}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <TouchableOpacity style={styles.goButton} onPress={openExternalBrowser}>
          <Text style={styles.goButtonText}>Go</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.webViewPlaceholder}>
        <Text style={styles.placeholderText}>
          📱 WebView not available in this demo
        </Text>
        <Text style={styles.placeholderSubtext}>
          Tap "Go" to open in external browser
        </Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>← Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{
            title: 'Cat App',
            headerStyle: {
              backgroundColor: '#007AFF',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen 
          name="WebView" 
          component={WebViewScreen}
          options={{
            title: 'Web Browser',
            headerStyle: {
              backgroundColor: '#4CAF50',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#fff'
  },
  container: {
    flex: 1,
    padding: 16,
    paddingBottom: 30
  },
  catImage: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 15,
    marginTop: 10,
    borderRadius: 75
  },
  webButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  webButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#f9f9f9'
  },
  submitButtonContainer: {
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333'
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333'
  },
  email: {
    color: '#666',
    fontSize: 14,
    marginTop: 2
  },
  userMessage: {
    color: '#888',
    fontSize: 13,
    marginTop: 4
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 15
  },
  pageButton: {
    padding: 10,
    backgroundColor: '#007AFF',
    borderRadius: 6,
    marginHorizontal: 8,
    minWidth: 70,
    alignItems: 'center'
  },
  pageText: {
    color: '#fff',
    fontWeight: '500'
  },
  disabledButton: {
    backgroundColor: '#ccc'
  },
  webViewContainer: {
    flex: 1,
    backgroundColor: '#fff'
  },
  urlInputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#f5f5f5',
    alignItems: 'center'
  },
  urlInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginRight: 10
  },
  goButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    minWidth: 50,
    alignItems: 'center'
  },
  goButtonText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  webViewPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center'
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30
  },
  backButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  backButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
});