import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as yup from 'yup';
import Formulario from './components/Formulario';
import Listagem from './components/Listagem';

// Item 1 — Interface do Produto (TypeScript-style via JSDoc)
/**
 * @typedef {Object} Produto
 * @property {number} id
 * @property {string} nome
 * @property {number} preco
 * @property {number} estoque
 * @property {boolean} ativo
 */

// Item 1 — Schema de validação com Yup
export const produtoSchema = yup.object({
  nome:    yup.string().required('Nome é obrigatório'),
  preco:   yup.number().positive('Preço deve ser positivo').required('Preço é obrigatório'),
  estoque: yup.number().integer().min(0, 'Estoque não pode ser negativo').required('Estoque é obrigatório'),
  ativo:   yup.boolean().required(),
});

export default function App() {
  // Item 4 — Hoisting: variáveis de estado aqui no pai
  const [tela, setTela]         = useState('formulario');
  const [lista, setLista]       = useState([]);
  const [contador, setContador] = useState(1);

  // Item 5 — Função cadastrar no componente pai, passada via props
  function cadastrar(dados) {
    const novoProduto = {
      id:      contador,
      nome:    dados.nome,
      preco:   parseFloat(dados.preco),
      estoque: parseInt(dados.estoque),
      ativo:   dados.ativo,
    };
    setLista([...lista, novoProduto]);
    setContador(contador + 1);
    setTela('listagem');
  }

  return (
    <View style={styles.container}>
      {/* Item 2 — View de cima: 20% navy com título */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Gerenciar Produtos</Text>
      </View>

      {/* Item 2 — View de baixo: 80% com navegação */}
      <View style={styles.body}>
        {/* Botões de navegação */}
        <View style={styles.navBar}>
          <TouchableOpacity
            style={[styles.navBtn, tela === 'formulario' && styles.navBtnAtivo]}
            onPress={() => setTela('formulario')}
          >
            <Text style={styles.navBtnText}>Formulário</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.navBtn, tela === 'listagem' && styles.navBtnAtivo]}
            onPress={() => setTela('listagem')}
          >
            <Text style={styles.navBtnText}>Listagem</Text>
          </TouchableOpacity>
        </View>

        {tela === 'formulario'
          ? <Formulario cadastrar={cadastrar} navegarParaListagem={() => setTela('listagem')} />
          : <Listagem
              lista={lista}
              setLista={setLista}
              navegarParaFormulario={() => setTela('formulario')}
            />
        }
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flex: 0.2,
    backgroundColor: 'navy',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  body: {
    flex: 0.8,
    padding: 16,
  },
  navBar: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  navBtn: {
    flex: 1,
    padding: 10,
    backgroundColor: '#ddd',
    borderRadius: 6,
    alignItems: 'center',
  },
  navBtnAtivo: {
    backgroundColor: 'navy',
  },
  navBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
