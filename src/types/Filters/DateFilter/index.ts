import { TOptionType } from "../../CustomSelect"

export type TDateFilterProps = {
    onDateFilterChange:Function
    currentDateFilter:TOptionType<string>
    queryForAll?:string
}