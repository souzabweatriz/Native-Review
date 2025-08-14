import { View, Text, StyleSheet, Button } from 'react-native';
import { Link } from 'expo-router';

export default function Sobre() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>ℹ️Sobre o App</Text>
            <Link href="/" asChild style={styles.link}>
                <Button title="⬅️ Voltar para Home" />
            </Link>
            <Link href="/contato" asChild style={styles.link}>
                <Button title="Ir para Contato➡️" />
            </Link>
            <Link href="/produto" asChild style={styles.link}>
                <Button title="Ir para Produto➡️" />
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 20,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titulo: {
        fontSize: 24,
        marginBottom: 20,
        fontWeight: 'bold',
    },
})