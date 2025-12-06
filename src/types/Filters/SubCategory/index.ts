import { TOptionType } from "../../CustomSelect"

export type TSubCategoryFilterProps = {
    onSubCategoryFilterChange:Function
    currentSubCategoryFilter:TOptionType<string>
    showOnlyProductSubCategory?:boolean
}