import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';

import Slider from '@react-native-community/slider';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  const [carga, setCarga] = useState(2000);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const iniciarPesagem = () => {

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (carga > 4500) {
        setModalVisible(true);
      }

    }, 2000);

  };

  const resetarSistema = () => {
    setCarga(2000);
    setModalVisible(false);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>

        <View style={styles.container}>

          <Text style={styles.titulo}>
            Protocolo de Carregamento
          </Text>

          <View style={styles.boxControle}>

            <Text style={styles.label}>
              Carga Alvo: {carga} kg
            </Text>

            <Slider
              minimumValue={0}
              maximumValue={5000}
              step={50}
              value={carga}
              onValueChange={setCarga}
              minimumTrackTintColor="#0077ff"
              maximumTrackTintColor="#000"
            />

          </View>

          <TouchableOpacity
            style={styles.botao}
            onPress={iniciarPesagem}
            disabled={loading}
          >
            <Text style={styles.textoBotao}>
              Iniciar Pesagem
            </Text>
          </TouchableOpacity>

          {/* Loading Pesagem */}
          {loading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color="#0077ff" />
              <Text style={styles.loadingTexto}>
                Estabilizando Células de Carga...
              </Text>
            </View>
          )}

          {/* Modal Alerta */}
          <Modal
            transparent={true}
            visible={modalVisible}
            animationType="slide"
          >

            <View style={styles.modalOverlay}>

              <View style={styles.modalBox}>

                <Text style={styles.alertaTitulo}>
                  ALERTA
                </Text>

                <Text style={styles.alertaTexto}>
                  Limite de Segurança Atingido.
                  {"\n"}
                  Risco de fadiga estrutural
                </Text>

                <TouchableOpacity
                  style={styles.botaoReset}
                  onPress={resetarSistema}
                >
                  <Text style={styles.textoBotao}>
                    Confirmar e Resetar
                  </Text>
                </TouchableOpacity>

              </View>

            </View>

          </Modal>

        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0f172a'
  },

  titulo: {
    fontSize: 22,
    color: '#38bdf8',
    fontWeight: 'bold',
    marginBottom: 30
  },

  boxControle: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10
  },

  botao: {
    backgroundColor: '#0077ff',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center'
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  },

  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center'
  },

  loadingTexto: {
    color: '#fff',
    marginTop: 10
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)'
  },

  modalBox: {
    backgroundColor: '#ff1e1e',
    padding: 30,
    borderRadius: 15,
    width: '85%',
    alignItems: 'center'
  },

  alertaTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15
  },

  alertaTexto: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold'
  },

  botaoReset: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center'
  }

});