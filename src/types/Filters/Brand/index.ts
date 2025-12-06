import { TOptionType } from "../../CustomSelect"

export type TBrandFilterProps = {
    onBrandFilterChange:Function
    currentBrandFilter:TOptionType<string>
    isAccesory: Boolean
}