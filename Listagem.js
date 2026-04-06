import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import ItemProduto from './ItemProduto';

// Item 7 — Componente Listagem com FlatList
export default function Listagem({ lista, navegarParaFormulario, setLista }) {

  // Função para deletar um produto da lista pelo id
  function handleDeletar(id) {
    setLista(prev => prev.filter(p => p.id !== id));
  }

  return (
    <View style={styles.container}>
      {/* Item 7 — Navegação para o formulário */}
      <TouchableOpacity style={styles.btnFormulario} onPress={navegarParaFormulario}>
        <Text style={styles.btnText}>+ Novo Produto</Text>
      </TouchableOpacity>

      {lista.length === 0 ? (
        <Text style={styles.vazio}>Nenhum produto cadastrado.</Text>
      ) : (
        // Item 7 — FlatList exibindo todos os produtos via ItemProduto
        <FlatList
          data={lista}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <ItemProduto item={item} onDeletar={handleDeletar} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  btnFormulario: {
    backgroundColor: 'navy',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 14,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  vazio: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30,
    fontSize: 15,
  },
});
