import "./global.css";

//para ejecutar script:
//import { crearDatosIniciales } from "./src/scripts/seedFirestore";

import React, { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { AuthProvider } from "./src/context/AuthContext";
import AppNavigator from "./src/navigation/AppNavigator";
import SplashScreen from "./src/screens/SplashScreen";

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);
/* Para ejecutar script:
  useEffect(() => {
  crearDatosIniciales();
}, []);
*/
  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </>
  );
};



export default App;
