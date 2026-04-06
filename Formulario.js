import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { produtoSchema } from '../App';

// Item 3 — Componente Formulario
export default function Formulario({ cadastrar, navegarParaListagem }) {
  // Item 4 — Variáveis de estado controlando cada TextInput
  const [nome,    setNome]    = useState('');
  const [preco,   setPreco]   = useState('');
  const [estoque, setEstoque] = useState('');
  const [ativo,   setAtivo]   = useState(true);

  // Item 5 — Chama a função cadastrar recebida via props
  async function handleCadastrar() {
    try {
      await produtoSchema.validate({ nome, preco, estoque, ativo });
      cadastrar({ nome, preco, estoque, ativo });
      // Limpa o formulário após cadastrar
      setNome('');
      setPreco('');
      setEstoque('');
      setAtivo(true);
    } catch (err) {
      Alert.alert('Erro de validação', err.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Nome do produto"
      />

      <Text style={styles.label}>Preço</Text>
      <TextInput
        style={styles.input}
        value={preco}
        onChangeText={setPreco}
        placeholder="0.00"
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Estoque</Text>
      <TextInput
        style={styles.input}
        value={estoque}
        onChangeText={setEstoque}
        placeholder="Quantidade em estoque"
        keyboardType="numeric"
      />

      <View style={styles.switchRow}>
        <Text style={styles.label}>Ativo</Text>
        <Switch value={ativo} onValueChange={setAtivo} />
      </View>

      {/* Item 3 — Botão cadastrar */}
      <TouchableOpacity style={styles.btnCadastrar} onPress={handleCadastrar}>
        <Text style={styles.btnText}>Cadastrar</Text>
      </TouchableOpacity>

      {/* Item 3 — Navegação para listagem */}
      <TouchableOpacity style={styles.btnListagem} onPress={navegarParaListagem}>
        <Text style={styles.btnListagemText}>Ver Listagem</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 10,
    marginBottom: 14,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  btnCadastrar: {
    backgroundColor: 'navy',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnListagem: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'navy',
  },
  btnListagemText: {
    color: 'navy',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
