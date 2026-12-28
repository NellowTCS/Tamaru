type TamaruTheme = "default" | "aqua" | "red" | "glossy" | "metal" | "neon" | "sunset";
type TamaruScrollMode = "page" | "nearest" | "horizontal" | "momentum";
interface TamaruConfig {
  enabled?: boolean;
  sound?: boolean;
  rollSoundLevel?: number;
  haptics?: boolean;
  theme?: TamaruTheme;
  customTheme?: Record<string, string>;
  scrollMode?: TamaruScrollMode;
  scrollFallback?: "document" | "none" | "container";
  scrollFallbackContainer?: string;
  friction?: number;
  sensitivity?: number;
  snapDistance?: number;
  size?: number;
  startMinimized?: boolean;
  stickMode?: boolean;
  stickModeTargetCycleKey?: "Shift" | "Alt" | "Control" | "Meta" | "None";
  stickModeCycleSnap?: boolean;
}
/**
 * Detects iOS-like platforms: iPhone/iPad/iPod, or macOS with touch support
 */
export declare function isIOSLike(): boolean;
export declare function initVirtualTrackball(config?: TamaruConfig): void;
export declare function updateVirtualTrackballConfig(newConfig: Partial<TamaruConfig>): void;
export declare function destroyVirtualTrackball(): void;
export declare function hideVirtualTrackball(): void;
export {};
//# sourceMappingURL=main.d.mts.map