import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function Index() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 10.0.2.2 is used in Android emulators to access localhost of the host machine
    // For iOS simulator, localhost works. We use localhost for simplicity.
    // If you test on a physical device, replace localhost with your computer's local IP address.
    fetch('http://localhost:4000/api/mobile/status')
      .then(response => response.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.text}>Connecting to Node.js API...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>React Native Mobile App</Text>
      <Text style={styles.status}>
        {data ? "✅ Connected to Node.js API!" : "❌ Failed to connect"}
      </Text>
      {data && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>API Response:</Text>
          <Text style={styles.cardText}>Status: {data.status}</Text>
          <Text style={styles.cardText}>Message: {data.message}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    marginTop: 10,
    fontSize: 16,
  },
  status: {
    fontSize: 18,
    marginBottom: 30,
    fontWeight: '600',
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '100%',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
});
