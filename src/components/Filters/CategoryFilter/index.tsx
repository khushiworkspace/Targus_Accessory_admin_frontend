import React, { useEffect, useState } from "react";
import { useCallback } from "react";
import { TOptionType } from "../../../types/CustomSelect";
import Multiselect from "multiselect-react-dropdown";
import CustomArrow from "../../../utils/CustomStyleComponent/ArrowComponent";
import CustomCrossButton from "../../../utils/CustomStyleComponent/CrossButtonComponent";
import { toast } from "react-toastify";
import { TCategoryFilterProps } from "../../../types/Filters/CategoryFilter";
import { getCategory } from "../../../generatedRequest/category";
import CustomTooltip from "../../../utils/CustomStyleComponent/TooltipComponent";

const CategoryFilter = ({onCategoryFilterChange,currentCategoryFilter}: TCategoryFilterProps) => {
  const [allCategory, setAllCategory] = useState([]);

  const style = {
    multiSelectContainer: {
      minheight: "44px",

      border: "1px solid var(--bs-gray-100)",

      // styles for the multiselect container
    },
    searchBox: {
      minheight: "44px",
      fontWeight: "500",
      minwidth: "40px",
      maxwidth: "40px",
      display: "flex",
      alignItems: "center",
      width: "350px"

      // styles for the search wrapper
    },
    chips: {
      // To change css chips(Selected options)
      marginBottom: "0",
    },
  };

  useEffect(() => {
    const fn = async () => {
      try {
        const response = await getCategory();
        if (response.data.status) {
          setAllCategory(response.data.data.data);
        } else {
          toast.error("Something went wrong");
        }
      } catch (error) {
        toast.error("Network Error");
      } finally {
      }
    };
    fn();
  }, []);

  const handleCategoryFilter = useCallback(
    (data: any) => {
     onCategoryFilterChange(data)
    },
    []
  );

  return (
    <Multiselect
      options={allCategory}
      displayValue="categoryName"
      placeholder="Select Category"
      hidePlaceholder={true}
      selectionLimit={3}
      style={style}
      showArrow={true}
      customArrow={<CustomArrow />}
      customCloseIcon={<CustomCrossButton />}
      avoidHighlightFirstOption={true}
      showCheckbox={true}
      onSelect={handleCategoryFilter}
      onRemove={handleCategoryFilter}
      selectedValueDecorator={(value: string, option: any) => {
        return (
          <CustomTooltip value={value} truncated={true} option={option}/>
        );
      }}
    />
  );
};

export default React.memo(CategoryFilter);
