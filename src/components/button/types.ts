import type {
  ButtonEmits as PrimeButtonEmits,
  ButtonProps as PrimeButtonProps,
  ButtonSlots as PrimeButtonSlots,
} from 'primevue/button';

export type TsButtonSeverity = 'primary' | 'secondary' | 'soft' | 'danger';

export type Props = Omit<PrimeButtonProps, 'severity'> & {
  severity?: TsButtonSeverity;
};
export type Emits = PrimeButtonEmits;
export type Slots = PrimeButtonSlots;
