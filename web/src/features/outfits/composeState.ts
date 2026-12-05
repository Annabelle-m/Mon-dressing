/** État de navigation vers l'écran « Composer une tenue » (pièces présélectionnées). */
export interface ComposeLocationState {
  garmentIds: string[];
}

export const isComposeState = (value: unknown): value is ComposeLocationState =>
  typeof value === 'object' && value !== null && Array.isArray((value as ComposeLocationState).garmentIds);
