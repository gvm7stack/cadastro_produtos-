import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Item 6 — Componente de detalhe de cada item da lista
export default function ItemProduto({ item, onDeletar }) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.linha}>Nome: {item.nome}</Text>
        <Text style={styles.linha}>Preço: R$ {parseFloat(item.preco).toFixed(2)}</Text>
        <Text style={styles.linha}>Estoque: {item.estoque}</Text>
      </View>

      {/* Botão de deletar com ícone de lixeira (texto) */}
      <TouchableOpacity style={styles.btnDeletar} onPress={() => onDeletar(item.id)}>
        <Text style={styles.lixeira}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  // Item 6 — borda verde conforme anexo (cor da borda do card no enunciado)
  card: {
    borderWidth: 2,
    borderColor: 'green',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
  },
  info: {
    flex: 1,
  },
  linha: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  btnDeletar: {
    padding: 8,
  },
  lixeira: {
    fontSize: 22,
  },
});
