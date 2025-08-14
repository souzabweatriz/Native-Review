import {View, Text, StyleSheet, Button} from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
    return (
        <View style={styles.container}> 
            <Text style={styles.titulo}>🏡Página Inicial</Text>
            <Link href="/sobre" asChild style={styles.link}>
            <Button title="Ir para Sobre ➡️" />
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