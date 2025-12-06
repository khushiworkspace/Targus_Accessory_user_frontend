export interface TOptionType<T> {
    value: T;
    label: string;
    
}
export type TSelectProps = {
    options: TOptionType<any>[];
    className?: string;
    size?: string;
    label?: string;
    name?: string;
    value?: TOptionType<any>;
    error?: string;
    getOptionLabel?: (option: TOptionType<any>) => string;
    getOptionValue?: (option: TOptionType<any>) => string;
    onChange?: (value: TOptionType<any> | undefined) => void;
}