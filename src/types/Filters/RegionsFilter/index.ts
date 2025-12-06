import { TOptionType } from "../../CustomSelect"

export type TRegionFilterProps = {
    onRegionFilterChange:Function
    currentRegionFilter:TOptionType<string>
    queryForAll?:string
}