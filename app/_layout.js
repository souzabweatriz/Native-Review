import { Stack } from "expo-router";

export default function Layout() {
    return(
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: '#e45673' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        />
    )
}