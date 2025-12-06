import { TRegionFormData } from "./Region";

export type SaveRegionPayload = TRegionFormData;
export type CreateRegionPayload = TRegionFormData;
export type UpdateRegionPayload = TRegionFormData;
export type UpdateStatusPayload = {
  status: string;
  id: string;
};
export type UpdateMakeDefaultPayload = {
  isDefault: boolean;
  id: string;
};