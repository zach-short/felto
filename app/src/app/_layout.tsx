import { RootProviders } from "@/components/root-providers";
import { RootStack } from "@/components/root-stack";

export default function RootLayout() {
  return (
    <RootProviders>
      <RootStack />
    </RootProviders>
  );
}
