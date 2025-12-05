/// <reference types="vite/client" />

// Placid Editor SDK types
declare global {
  interface Window {
    EditorSDK: {
      editor: {
        create: (container: HTMLElement, config: {
          access_token: string
          template_uuid: string
          prefill_layers: Record<string, any>
        }) => any
      }
    }
  }
}