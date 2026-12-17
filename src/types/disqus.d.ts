export {};

declare global {
  interface DisqusPageConfig {
    url: string;
    identifier: string;
  }

  interface Window {
    /**
     * Callback consumed by the Disqus embed script. It is declared here so
     * TypeScript knows about the global instead of us reaching for `any`.
     */
    disqus_config?: (this: { page: DisqusPageConfig }) => void;
  }
}
