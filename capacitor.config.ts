import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
  appId: "com.hatcat.bell",
  appName: "Bell",
  // Loads the built web app from the bell repo.
  webDir: "../bell/dist",
  server: {
    androidScheme: "https",
  },
}

export default config
