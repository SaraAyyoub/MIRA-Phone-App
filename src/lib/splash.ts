import * as SplashScreen from 'expo-splash-screen';

let hidden = false;

export function keepNativeSplash() {
  SplashScreen.setOptions({ duration: 250, fade: true });
  void SplashScreen.preventAutoHideAsync().catch(() => undefined);
}

export function hideNativeSplash() {
  if (hidden) return;
  hidden = true;
  void SplashScreen.hideAsync().catch(() => undefined);
}
