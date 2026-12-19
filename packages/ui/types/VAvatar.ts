export type VAvatarSize = "sm" | "md";
export type VAvatarShape = "circle" | "square";
export type VAvatarTone = "solid" | "soft";

export interface VAvatarProps {
  initials: string;
  size?: VAvatarSize;
  shape?: VAvatarShape;
  tone?: VAvatarTone;
}
