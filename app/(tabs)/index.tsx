import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

type Transaction = {
  id: string;
  text: string;
  amount: number;
};

export default function HomeScreen() {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = () => {
    if (!text || !amount) return;

    const newItem: Transaction = {
      id: Date.now().toString(),
      text,
      amount: parseFloat(amount),
    };

    setTransactions([newItem, ...transactions]);
    setText('');
    setAmount('');
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0);
  const income = amounts.filter(a => a > 0).reduce((acc, val) => acc + val, 0);
  const expense = amounts.filter(a => a < 0).reduce((acc, val) => acc + val, 0);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>💸 Finance Tracker</Text>

      {/* SUMMARY CARD */}
      <View style={styles.card}>
        <Text style={styles.total}>Rp {total}</Text>
        <View style={styles.row}>
          <Text style={styles.income}>+ {income}</Text>
          <Text style={styles.expense}>- {Math.abs(expense)}</Text>
        </View>
      </View>

      {/* INPUT */}
      <View style={styles.card}>
        <TextInput
          placeholder="Deskripsi"
          value={text}
          onChangeText={setText}
          style={styles.input}
        />

        <TextInput
          placeholder="Jumlah (+/-)"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={addTransaction}>
          <Text style={styles.buttonText}>Tambah</Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 10 }}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.itemText}>{item.text}</Text>
              <Text
                style={[
                  styles.amount,
                  { color: item.amount > 0 ? '#22c55e' : '#ef4444' },
                ]}
              >
                Rp {item.amount}
              </Text>
            </View>

            <TouchableOpacity onPress={() => deleteTransaction(item.id)}>
              <Text style={{ color: '#ef4444', fontWeight: 'bold' }}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* BOTTOM BAR */}
      <View style={styles.bottomBar}>
        <Text style={styles.tabActive}>Home</Text>
        <Text style={styles.tab}>Stats</Text>
        <Text style={styles.tab}>Profile</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // FIX background
    padding: 20,
    paddingTop: 50,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },

  total: {
    fontSize: 28,
    fontWeight: 'bold',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },

  income: {
    color: '#22c55e',
    fontWeight: 'bold',
  },

  expense: {
    color: '#ef4444',
    fontWeight: 'bold',
  },

  input: {
    borderBottomWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
    paddingVertical: 5,
  },

  button: {
    backgroundColor: '#111',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  item: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  itemText: {
    fontWeight: 'bold',
  },

  amount: {
    marginTop: 5,
  },

  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },

  tab: {
    color: '#888',
  },

  tabActive: {
    color: '#111',
    fontWeight: 'bold',
  },
});