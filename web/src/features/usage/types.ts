export const UsageStatus = { Regular: 'regular', Underused: 'underused', Forgotten: 'forgotten' } as const;
export type UsageStatus = (typeof UsageStatus)[keyof typeof UsageStatus];

export interface GarmentUsage {
  garmentId: string;
  favoriteCount: number;
  dislikeCount: number;
  status: UsageStatus;
}

export interface GarmentUsageDto {
  garment_id: string;
  favorite_count: number;
  dislike_count: number;
  status: UsageStatus;
}
