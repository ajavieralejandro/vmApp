import { Slot, useRouter } from "expo-router";
import { useEffect, useState } from "react";

export default function RootLayout() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false); // Simulación de auth

  useEffect(() => {
    if (loggedIn) {
      router.replace("../(tabs)"); // relativa → va al layout de tabs
    } else {
      router.replace("../auth/login"); // relativa → va al login
    }
  }, [loggedIn]);

  return <Slot />;
}
